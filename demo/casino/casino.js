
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
 const RW={x:0,y:0,z:0},BJT={x:0,z:0},RLT={x:0,z:0},BART={x:0,z:0};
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
  x.font="600 20px Georgia";x.fillStyle="#e9e2c9";["1st 12","2nd 12","3rd 12"].forEach((t,i)=>{x.strokeRect(x0-70,y0+i*ch*4,66,ch*4);x.save();x.translate(x0-37,y0+i*ch*4+ch*2);x.rotate(-Math.PI/2);x.fillText(t,0,0);x.restore()});
  ["1-18","EVEN","RED","BLACK","ODD","19-36"].forEach((t,j)=>{const by=y0+j*96;x.strokeRect(404,by,96,96);x.save();x.translate(452,by+48);x.rotate(-Math.PI/2);if(t==="RED"||t==="BLACK"){x.fillStyle=t==="RED"?"#b3161c":"#111";x.beginPath();x.moveTo(-30,0);x.lineTo(0,-22);x.lineTo(30,0);x.lineTo(0,22);x.closePath();x.fill();x.strokeStyle="#e9e2c9";x.stroke()}else{x.fillStyle="#e9e2c9";x.fillText(t,0,0)}x.restore()});
  for(let c=0;c<3;c++){x.strokeRect(x0+c*cw,y0+12*ch,cw,ch);x.fillStyle="#e9e2c9";x.font="600 18px Georgia";x.fillText("2 to 1",x0+c*cw+cw/2,y0+12*ch+25)}});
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
  bx(12.2,16.9,0,.014,PZ0-.25,34,"#6f6a63",EXT);/* beginnt unter dem Gehweg, knapp tiefer (kein Flimmern) */bx(16.9,XR,0,.02,PZ1+.18,34,"#6f6a63",EXT);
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
 for(const[x,z]of[[16.25,33.3]]){o(G.cyl,C(M.t(x,.28,z),M.s(.6,.56,.6)),"#8b867d",EXT);o(G.cone,C(M.t(x,1.35,z),M.s(.75,1.6,.75)),"#15291b",EXT)}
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
 {const m=PM(13.95+RU,7.3,FY,Math.PI+.3);COL.push([X(13.95+RU)-.3,X(13.95+RU)+.3,Z(7.3)-.3,Z(7.3)+.3,FY+1.25]);COL.push([X(13.25+RU)-.25,X(13.25+RU)+.25,Z(7.4)-.25,Z(7.4)+.25,FY+1.9]);o(G.box,C(m,M.t(0,.5,0),M.s(.58,.1,.56)),LEATH,{tex:leathT});o(G.box,C(m,M.t(0,.9,-.26),M.rx(-.08),M.s(.58,.72,.1)),LEATH,{tex:tuftT});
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
  {const CC=["#c81e1e","#c81e1e","#1e4ec8","#1e4ec8","#1f8a3a","#1f8a3a","#e07a10","#e07a10","#6e0f4f","#6e0f4f"],cw=.08;/* Chip-Rack des Dealers: 10 Rinnen, je Wert 2 Reihen liegender Chips */
   for(let k=0;k<10;k++){const x=cx+.36-k*cw;/* vom Spieler aus links 5 … rechts 100 */o(G.cyl,C(M.t(x,FY+.895,cz-.1),M.rx(Math.PI/2),M.s(.052,.125,.052)),CC[k]);
    for(let r=0;r<6;r++)o(G.cyl,C(M.t(x,FY+.895,cz-.155+r*.022),M.rx(Math.PI/2),M.s(.0535,.0035,.0535)),"#eee8da");
    if(k)bx(x+cw/2-.006,x+cw/2+.006,FY+.86,FY+.912,cz-.17,cz-.03,"#141414")}}
  bx(cx+.86,cx+1.1,FY+.86,FY+.98,cz-.2,cz-.04,"#3a1a0e");
  COL.push([cx-1.0,cx+1.0,cz-1.3,cz+.15,FY+.92]);COL.push([cx-1.45,cx+1.45,cz-.55,cz+.15,FY+.92]);TABLES.push({id:"blackjack",x:cx,z:cz+DZ});BJT.x=cx;BJT.z=cz+DZ;COL.push([cx-.4,cx+.4,cz+.25,cz+.85,FY+1.9]);/* Dealer */
  bx(cx-.5,cx+.5,3.0,3.1,cz-.32,cz-.18,BRASS);o(G.cyl,segM([cx-.4,3.1,cz-.25],[cx-.4,CEIL,cz-.25],.01),"#111");o(G.cyl,segM([cx+.4,3.1,cz-.25],[cx+.4,CEIL,cz-.25],.01),"#111");bx(cx-.48,cx+.48,2.985,2.995,cz-.3,cz-.2,"#fff1c8",{unlit:1});
  for(const q of[-.3,0,.3])LIGHTS.add([cx+q,2.96,cz-.25],[1,.85,.55],.5);
  for(let k=0;k<7;k++){const a=Math.PI+Math.PI*(k+1)/8,x=cx+Math.cos(a)*1.9,z=cz+Math.sin(a)*1.9,L=[cx+Math.cos(a)*.4,FY+.86,cz+Math.sin(a)*.4],y=lookYaw(x,z,L);armchairV(x,z,y);seat("chair",x,z,y,.5,L,"blackjack seat "+(k+1),"blackjack");SEATS[SEATS.length-1].a=a}}
 // 03 Roulette – echter 3D-Kessel, dreht sich langsam

 {const u=10.1,v=2.25,cx=X(u),cz=Z(v);bx(cx-.66,cx+.66,FY,FY+.82,cz-1.3,cz+1.3,MAH);bx(cx-.7,cx+.7,FY+.82,FY+.88,cz-1.34,cz+1.34,"#2a120a");
  o(G.quad,C(M.t(cx,FY+.886,cz-.3),M.ry(Math.PI),M.rx(-Math.PI/2),M.s(1.18,1.9,1)),[1,1,1],{tex:feltR});o(G.quad,C(M.t(cx,FY+.885,cz+.8),M.rx(-Math.PI/2),M.s(1.18,.95,1)),"#0f4a2e");
  const wx=cx,wy=FY+.88,wz=cz+.78;RW.x=wx;RW.y=wy;RW.z=wz+DZ;const W=M.t(wx,wy,wz);
  o(arcSlab(.4,.5,0,Math.PI*2,0,.2,40),W,"#3b2414");o(arcSlab(.48,.515,0,Math.PI*2,.195,.215,40),W,BRASS);
  o(coneRing(.33,.115,.405,.19,40),W,"#4a2c16");o(arcSlab(.3,.335,0,Math.PI*2,.07,.115,40),W,"#2a1a0e");
  for(let k=0;k<8;k++){const a=k/8*Math.PI*2+.2;o(G.box,C(W,M.t(Math.cos(a)*.37,.16,Math.sin(a)*.37),M.ry(-a),M.rz(.5),M.s(.035,.012,.02)),BRASS)}
  {const CC=["#c81e1e","#1e4ec8","#1f8a3a","#e07a10","#6e0f4f"];/* Croupier-Chips: flache Stapel an den Ecken neben dem Kessel */
   [[-.53,1.08,0,6],[-.53,1.15,1,4],[-.47,1.2,2,5],[.53,1.08,3,5],[.53,1.15,4,7],[.47,1.2,0,3]].forEach(([dx,dz,c,n])=>{for(let h=0;h<n;h++)o(G.cyl,C(M.t(cx+dx+(h%2)*.0015,FY+.889+.0035+h*.0075,cz+dz),M.s(.044,.007,.044)),CC[c])})}
  COL.push([cx-.75,cx+.75,cz-1.4,cz+1.4,FY+.9]);TABLES.push({id:"roulette",x:cx,z:cz+DZ});RLT.x=cx;RLT.z=cz+DZ;COL.push([cx-.35,cx+.35,cz+1.5,cz+2.0,FY+1.9]);/* Croupier */
  o(G.cone,C(M.t(wx,2.95,wz),M.s(.6,.3,.6)),BRASS);o(G.cyl,segM([wx,3.1,wz],[wx,CEIL,wz],.01),"#111");LIGHTS.add([wx,2.8,wz],[1,.85,.55],.7);
  const st=(x,z,L,i)=>{const y=lookYaw(x,z,L);stool(x,z,y,.68,"#5b4a2a",1);seat("stool",x,z,y,.68,L,"roulette seat "+i,"roulette")};
  [-.75,0,.75].forEach((dz,i)=>{st(cx+1.15,cz-.3+dz,[cx,FY+.88,cz-.3+dz],i+1);st(cx-1.15,cz-.3+dz,[cx,FY+.88,cz-.3+dz],i+4)});st(cx,cz-1.85,[cx,FY+.88,cz-.6],7)}
 ROT.push({g:arcSlab(0,.3,0,Math.PI*2,.07,.085,48),m:I,c:[1,1,1],tex:wheelT});
 for(let i=0;i<37;i++){const a=i/37*Math.PI*2+Math.PI;ROT.push({g:G.box,m:C(M.ry(-a),M.t(.203,.091,0),M.s(.064,.012,.005)),c:hex(BRASS)})}
 ROT.push({g:arcSlab(.295,.31,0,Math.PI*2,.085,.095,48),m:I,c:hex(BRASS)});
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
  TABLES.push({id:"bar",x:X(3),z:Z(9.6)+DZ});BART.x=cx;BART.z=cz+DZ}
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
 /* Sneaker als richtiges Modell: Obermaterial aus Querschnitten (rund, Ferse/Spitze geschlossen), Sohle mit Kante, leichte Spitzen-Anhebung.
    Modell-Raum: x = Breite, y = oben, z = vorn (Ferse −0,14 … Spitze +0,14), Unterkante y = 0. */
 const SHOEM=(()=>{const Lz=.28,NS=22,NR=16,spring=t=>.014*Math.max(0,(t-.78)/.22)**2;
  const wf=t=>.1*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.38)*(t<.5?.84+.32*t:1),hf=t=>(t<.35?.112:.112-.064*Math.pow((t-.35)/.65,1.25))*Math.pow(Math.max(0,Math.sin(Math.PI*Math.min(1,t))),.22);
  const fin=(P,I)=>{const N=new Array(P.length).fill(0),cx=0;for(let k=0;k<I.length;k+=3){const[a,b,c]=[I[k],I[k+1],I[k+2]],A=[P[a*3],P[a*3+1],P[a*3+2]],Bv=[P[b*3]-A[0],P[b*3+1]-A[1],P[b*3+2]-A[2]],Cv=[P[c*3]-A[0],P[c*3+1]-A[1],P[c*3+2]-A[2]];
    let n=[Bv[1]*Cv[2]-Bv[2]*Cv[1],Bv[2]*Cv[0]-Bv[0]*Cv[2],Bv[0]*Cv[1]-Bv[1]*Cv[0]];const d=[A[0]-cx,A[1]-.05,0];if(n[0]*d[0]+n[1]*d[1]<0){I[k+1]=c;I[k+2]=b;n=n.map(v=>-v)}
    for(const v of[a,b,c])for(let q=0;q<3;q++)N[v*3+q]+=n[q]}
   for(let v=0;v<N.length;v+=3){const l=Math.hypot(N[v],N[v+1],N[v+2])||1;N[v]/=l;N[v+1]/=l;N[v+2]/=l}return mk(P,N,P.map(()=>0).slice(0,P.length/3*2),I)};
  const up=(()=>{const P=[],I=[];for(let i=0;i<=NS;i++){const t=i/NS,z=(t-.5)*Lz,w=Math.max(.003,wf(t))/2,h=Math.max(.004,hf(t)),y0=.022+spring(t);
    for(let j=0;j<=NR;j++){const f=j/NR*Math.PI,c=Math.cos(f),s=Math.sin(f);P.push(w*Math.sign(c)*Math.pow(Math.abs(c),.55),y0+h*Math.pow(s,.75),z)}}
   for(let i=0;i<NS;i++)for(let j=0;j<NR;j++){const a=i*(NR+1)+j,b=a+NR+1;I.push(a,b,a+1,a+1,b,b+1)}return fin(P,I)})();
  const sole=(()=>{const P=[],I=[],R=[[-1,0],[-1.04,.012],[-1,.026],[1,.026],[1.04,.012],[1,0]];for(let i=0;i<=NS;i++){const t=i/NS,z=(t-.5)*(Lz+.012),w=Math.max(.003,wf(t)*1.06+.004)/2,y0=spring(t);for(const[a,b]of R)P.push(a*w,y0+b,z)}
   for(let i=0;i<NS;i++)for(let j=0;j<R.length;j++){const a=i*R.length+j,b=a+R.length,a1=i*R.length+(j+1)%R.length,b1=a1+R.length;I.push(a,b,a1,a1,b,b1)}
   const c0=P.length/3;P.push(0,.013,-(Lz+.012)/2,0,.013+spring(1),(Lz+.012)/2);for(let j=0;j<R.length;j++){const j1=(j+1)%R.length;I.push(c0,j1,j,c0+1,NS*R.length+j,NS*R.length+j1)}return fin(P,I)})();
  return{up,sole,top:t=>.022+spring(t)+hf(t),wid:t=>wf(t)/2,Lz}})();
 const sneakW=(push,W,up,sole,acc)=>{const q=(g,mm,c)=>push(g,M.mul(W,mm),c),S=SHOEM;push(S.up,W,up);push(S.sole,W,sole);
  /* Öffnung an der Ferse, Fersenlasche, Schnürung, Seitenstreifen, Zehenkappe */
  q(G.cyl,C(M.t(0,S.top(.24)-.004,-.062),M.rx(-.12),M.s(.062,.012,.085)),[.06,.06,.065]);
  q(G.box,C(M.t(0,S.top(.06)-.01,-.132),M.rx(.25),M.s(.03,.05,.012)),acc);
  for(let i=0;i<5;i++){const t=.42+i*.07,z=(t-.5)*S.Lz;q(G.box,C(M.t(0,S.top(t)-.002,z),M.rx(-.42),M.s(.044,.006,.012)),acc)}
  for(const s of[-1,1])q(G.box,C(M.t(s*(S.wid(.5)+.001),.05,.0),M.ry(s*.03),M.rx(.18),M.s(.004,.016,.12)),acc);
  q(G.box,C(M.t(0,.03,.128),M.s(.06,.012,.01)),acc)};
 /* Waren beider Läden. wc = Farbe an der Figur, hc = Farbe im Regal */
 const ITEMS=[["T-shirt","black",20,0,[.07,.07,.08],"#141416"],["T-shirt","white",20,0,[1.08,1.08,1.05],"#f2f2ee"],["T-shirt","orange",20,0,[1.2,.45,.09],"#f26a12"],
  ["jeans","bright blue",55,1,[.41,.52,.63],"#4f86d6"],["jeans","dark blue",55,1,[.1,.15,.34],"#1c2a52"],["jeans","black",55,1,[.065,.065,.075],"#151518"],
  ["sneakers","white",130,2,[1.08,1.08,1.05],"#f4f4f0"],["sneakers","black",130,2,[.05,.05,.055],"#101012"],
  ["T-shirt","gold",200,0,[.98,.66,.2],"#d9a52e"],["jeans","gold",5500,1,[.9,.6,.18],"#c99424"],["sneakers","gold",1300,2,[.98,.66,.2],"#d9a52e"],["sneakers","silver",1300,2,[.92,.95,1.0],"#c7cbd2"]]
  .map(([type,cn,p,slot,wc,hc])=>({type,cn,p,slot,wc,hc}));
 const SHOPV=[{sign:"shop/sign.png",pc:"#e2600d",price:["20 $","55 $","130 $"],tees:[0,1,2],jeans:[3,4,5],shoes:[6,7],tbl:["#f2f2ee","#141416","#f26a12","#1c2a52"],tbl2:["#4f86d6","#151518"],stand:["#1c2a52","#4f86d6","#151518"],manq:[[1,3,6],[2,5,7],[0,4,6]],clerk:[0,5,6]},
  {sign:"shop/sign_deluxe.png",pc:"#b8860b",price:["200 $","5500 $","1300 $"],tees:[8,8,8],jeans:[9,9,9],shoes:[10,11],tbl:["#d9a52e","#d9a52e","#d9a52e","#c99424"],tbl2:["#c99424","#c99424"],stand:["#c99424","#c99424","#c99424"],manq:[[8,9,10],[8,9,11],[8,9,10]],clerk:[8,5,11]},
  {sign:"shop/sign_getrich.png",signLit:1,jobs:1,mid:1,ext:"#e9e7e1",roof:"#8d8a85",band:"#f3f2ee",base:"#cfccc6",pc:"#111",price:[],tees:[],jeans:[],shoes:[],manq:[],clerk:[0,5,7]}];
 // ===== flomado. clothing & co (+ deluxe daneben) – Läden rechts vom Casino (je 8,5 × 7 m, Eingang zur Straße) =====
 const mkShop=(DX,V)=>{const TRX=M.t(DX,0,0),CP=b=>{b[0]+=DX;b[1]+=DX;COL0.push(b)};const X0=3.0,X1=11.5,Z0=37.5,Z1=44.5,SF=.12,H=3.2,FH=5.2,EXT={ext:1},SGX=7.25;
  const L=[],so=(g,m,c,ex={})=>L.push({g,m:DX?M.mul(TRX,m):m,c:col(c),...ex}),sb=(x0,x1,y0,y1,z0,z1,c,ex)=>so(G.box,B(x0,x1,y0,y1,z0,z1),c,ex);
  const solid=(x0,x1,z0,z1,top)=>{CP([x0,x1,z0,z1,top]);CAM0.push([x0+DX,x1+DX,0,top,z0,z1])};
  const DARK=V.ext||"#1d1e21",WHITE="#efeee9",OAK="#b98f5e",BLK="#141414",BAND=V.band||"#0e0f11",BASE=V.base||"#2a2b2e";
  const LOGO=tex("shop/logo.png"),SIGN=tex(V.sign);
  const oakT=cvT(512,512,(x,w,h)=>{const r=R(33);for(let i=0;i<8;i++){const g=r()*22|0;x.fillStyle=`rgb(${196+g},${158+g},${112+g})`;x.fillRect(i*64,0,64,h);x.fillStyle="rgba(70,40,10,.35)";x.fillRect(i*64,0,1.5,h);const cut=r()*h;x.fillRect(i*64,cut,64,1.5)}woodLines(x,w,h,r,.12)});
  const secT=(a,b,cw=512)=>cvT(cw,128,(x,w,h)=>{x.fillStyle="#f7f6f2";x.fillRect(0,0,w,h);x.fillStyle="#111";x.font="800 58px Inter, Arial, sans-serif";x.textBaseline="middle";x.fillText(a,28,h/2+2);x.font="600 46px Inter, Arial, sans-serif";x.textAlign="right";x.fillStyle=V.pc;x.fillText(b,w-28,h/2+2)});
  /* Preisschild an der Wand: eigene dünne Tafel mit Abstand zur Wand (kein Flimmern) */
  const tag=(x,y,z,ry,w,h,tx)=>{const m=C(M.t(x,y,z),M.ry(ry));so(G.box,C(m,M.t(0,0,-.012),M.s(w+.04,h+.04,.02)),BLK);so(G.quad,C(m,M.t(0,0,.0015),M.s(w,h,1)),[1,1,1],{tex:tx})};
  const POS=[[10.42,39.3],[10.42,40.4],[10.42,41.5],[4.08,40.54],[4.08,41.74],[4.08,42.94],[8.4,43.55],[6.2,43.55]];
  const WARE=V.tees.concat(V.jeans,V.shoes).map((it,i)=>({it,...ITEMS[it],x:POS[i][0],z:POS[i][1]}));
  // --- Boden, Sockel, Weg ---
  sb(X0-.04,X1+.04,0,SF-.02,Z0-.05,Z1+.05,BASE,EXT);solid(X0,X1,Z0,Z1,SF);
  so(boxW(X0+.15,X1-.15,SF-.02,SF,Z0+.15,Z1-.15,1.3,1.3),M.I(),[1,1,1],{tex:oakT});
  const PX=V.mid?7.25:9.5;sb(PX-.75,PX+.75,0,.014,30.3,Z0-.05,"#6f6a63",EXT);sb(PX-.4,PX+.4,SF,SF+.012,Z0+.2,Z0+.75,"#2b2b2b");
  // --- Wände: außen dunkel, innen weiß ---
  const wallZ=(x0,x1,z0,z1,y0,y1,inner)=>{sb(x0,x1,y0,y1,z0,z1,DARK,EXT);if(inner)sb(...inner,WHITE)};
  wallZ(X0,X1,Z1-.15,Z1,0,H+.35,[X0+.15,X1-.15,SF,H,Z1-.16,Z1-.15]);solid(X0,X1,Z1-.15,Z1,3.6);
  wallZ(X1-.15,X1,Z0,Z1,0,H+.35,[X1-.16,X1-.15,SF,H,Z0+.15,Z1-.15]);solid(X1-.15,X1,Z0,Z1,3.6);
  wallZ(X0,X0+.15,Z0,Z1,0,H+.35,[X0+.15,X0+.16,SF,H,Z0+.15,Z1-.15]);solid(X0,X0+.15,Z0,Z1,3.6);
  if(V.mid){
  /* Mitteleingang: Fenster links und rechts, Tür in der Mitte */
  {const d0=6.75,d1=7.75,win=(x0,x1)=>{sb(x0,x1,0,.35,Z0,Z0+.15,DARK,EXT);sb(x0,x1,2.75,H+.35,Z0,Z0+.15,DARK,EXT);sb(Math.max(x0,X0+.15),Math.min(x1,X1-.15),2.75,H,Z0+.15,Z0+.16,WHITE);solid(x0,x1,Z0,Z0+.15,3.6);
    sb(x0+(x0===X0?.15:0),x1-(x1===X1?.15:0),.33,.37,Z0-.02,Z0+.175,BLK,EXT);sb(x0+(x0===X0?.15:0),x1-(x1===X1?.15:0),2.73,2.79,Z0-.02,Z0+.175,BLK,EXT);
    sb(x0+.08,x1-.08,.37,2.73,Z0+.06,Z0+.08,[.72,.84,.92],{tr:1,a:.14,unlit:1,...EXT})};
   win(X0,d0);win(d1,X1);for(const x of[X0+.04,4.9,d0,d1,9.6,X1-.04])sb(x-.04,x+.04,.35,2.79,Z0-.01,Z0+.175,BLK,EXT);
   sb(d0,d1,2.45,H+.35,Z0,Z0+.15,DARK,EXT);sb(d0,d1,2.45,H,Z0+.15,Z0+.16,WHITE);sb(d0-.05,d1+.05,2.45,2.5,Z0-.01,Z0+.175,BLK,EXT);
   const hx=d1-.03,z0=Z0+.16,z1=Z0+.98;sb(hx-.03,hx+.03,SF,SF+.1,z0,z1,BLK);sb(hx-.03,hx+.03,2.32,2.42,z0,z1,BLK);sb(hx-.03,hx+.03,SF,2.42,z1-.07,z1,BLK);sb(hx-.03,hx+.03,SF,2.42,z0,z0+.05,BLK);
   so(G.cyl,segM([hx-.07,.8,z1-.16],[hx-.07,1.5,z1-.16],.012),"#c9c9c9");sb(hx-.01,hx+.01,SF+.1,2.32,z0+.05,z1-.07,[.72,.84,.92],{tr:1,a:.16,unlit:1});solid(hx-.06,hx+.06,z0,z1,2.42)}
  }else{
  wallZ(10.0,X1,Z0,Z0+.15,0,H+.35,[10.05,X1-.15,SF,H,Z0+.15,Z0+.16]);solid(10.0,X1,Z0,Z0+.15,3.6);
  sb(9.0,10.0,2.45,H+.35,Z0,Z0+.15,DARK,EXT);sb(9.0,10.05,2.45,H,Z0+.15,Z0+.16,WHITE);for(const x of[9.0,10.0])sb(x-.05,x+.05,SF,2.47,Z0-.01,Z0+.175,BLK,EXT);sb(8.95,10.05,2.45,2.5,Z0-.01,Z0+.175,BLK,EXT);/* Türrahmen steht vor der weißen Fläche */
  sb(X0,9.0,0,.35,Z0,Z0+.15,DARK,EXT);sb(X0,9.0,2.75,H+.35,Z0,Z0+.15,DARK,EXT);sb(X0+.15,9.0,2.75,H,Z0+.15,Z0+.16,WHITE);solid(X0,9.05,Z0,Z0+.15,3.6);
  for(const x of[X0+.04,4.5,6.0,7.5,8.95])sb(x-.04,x+.04,.35,2.79,Z0-.01,Z0+.175,BLK,EXT);sb(X0,9.0,.33,.37,Z0-.02,Z0+.175,BLK,EXT);sb(X0+.15,9.0,2.73,2.79,Z0-.02,Z0+.175,BLK,EXT);
  sb(X0+.08,8.92,.37,2.73,Z0+.06,Z0+.08,[.72,.84,.92],{tr:1,a:.14,unlit:1,...EXT});
  {const hx=9.97,z0=Z0+.16,z1=Z0+.98;sb(hx-.03,hx+.03,SF,SF+.1,z0,z1,BLK);sb(hx-.03,hx+.03,2.32,2.42,z0,z1,BLK);sb(hx-.03,hx+.03,SF,2.42,z1-.07,z1,BLK);sb(hx-.03,hx+.03,SF,2.42,z0,z0+.05,BLK);
   so(G.cyl,segM([hx-.07,.8,z1-.16],[hx-.07,1.5,z1-.16],.012),"#c9c9c9");sb(hx-.01,hx+.01,SF+.1,2.32,z0+.05,z1-.07,[.72,.84,.92],{tr:1,a:.16,unlit:1});solid(hx-.06,hx+.06,z0,z1,2.42)}
  }
  // --- Fassade mit großem leuchtendem Schriftzug ---
  sb(X0-.04,X1+.04,2.75,FH,Z0-.14,Z0,BAND,EXT);sb(X0-.04,X1+.04,FH-.06,FH,Z0-.2,Z0+.02,V.jobs?"#d9d7d1":BLK,EXT);
  so(G.quad,C(M.t(SGX,3.98,Z0-.146),M.ry(Math.PI),M.s(4.8,2.4,1)),[1,1,1],{tex:SIGN,unlit:1,tr:1,...EXT});
  // --- Dach / Decke, Schienenstrahler ---
  sb(X0-.04,X1+.04,H,H+.35,Z0,Z1,BASE,EXT);/* Satteldach (First parallel zur Straße) mit Giebelwänden links/rechts */
  {const y0=H+.35,RH=3.1,zm=(Z0+Z1)/2,hd=(Z1-Z0)/2,ov=.35,ang=Math.atan2(RH,hd),len=Math.hypot(RH,hd)+ov,RC=V.roof||"#575c64",
    tileT=cvT(256,256,(x,w,h)=>{x.fillStyle=RC;x.fillRect(0,0,w,h);for(let j=0;j<8;j++){x.fillStyle="rgba(0,0,0,.28)";x.fillRect(0,j*32+28,w,4);for(let i=0;i<8;i++){x.fillStyle=`rgba(255,255,255,${.03+((i*7+j*3)%5)*.012})`;x.fillRect(i*32+(j%2)*16,j*32,30,28)}}});
   for(const sg of[-1,1]){const m=C(M.t((X0+X1)/2,y0+RH/2-.02,zm+sg*hd/2),M.rx(sg*ang),M.t(0,0,sg*ov/2*0),M.s(X1-X0+.6,.1,len));so(boxW(-.5,.5,-.5,.5,-.5,.5,(X1-X0+.6)/2,len/2),C(M.t((X0+X1)/2,y0+RH/2+.05,zm+sg*(hd/2+ov/4)),M.rx(sg*ang),M.s(X1-X0+.6,.1,len)),[1,1,1],{tex:tileT,...EXT})}
   so(G.box,C(M.t((X0+X1)/2,y0+RH+.06,zm),M.rx(Math.PI/4),M.s(X1-X0+.62,.16,.16)),"#1c1d20",EXT);
   const P=[],N=[],U=[],I=[];for(const[x,nx]of[[X0,-1],[X1,1]]){const b=P.length/3;P.push(x,y0,Z0,x,y0,Z1,x,y0+RH,zm);N.push(nx,0,0,nx,0,0,nx,0,0);U.push(0,0,1,0,.5,1);I.push(...(nx<0?[b,b+1,b+2]:[b,b+2,b+1]))}so(mk(P,N,U,I),M.I(),DARK,EXT)}sb(X0+.15,X1-.15,H-.012,H,Z0+.15,Z1-.15,"#f4f3ef");
  for(const zr of[39.3,42.3]){sb(3.6,11.0,H-.05,H-.02,zr-.02,zr+.02,BLK);for(const x of[4.0,5.5,7.0,8.5,10.0]){so(G.cyl,C(M.t(x,H-.16,zr),M.rx(.4),M.s(.08,.18,.08)),BLK);so(G.cyl,C(M.t(x,H-.16,zr),M.rx(.4),M.t(0,-.092,0),M.s(.066,.008,.066)),"#fff1d0",{unlit:1})/* Linse genau am unteren Ende des Strahlers */}}
  // --- Lager (hinten links) mit geschlossener Tür ---
  sb(10.0,10.12,SF,H,43.0,Z1-.15,WHITE);solid(10.0,10.12,43.0,Z1,H);
  sb(10.0,10.35,SF,H,42.95,43.07,WHITE);sb(11.15,X1-.15,SF,H,42.95,43.07,WHITE);sb(10.35,11.15,2.25,H,42.95,43.07,WHITE);solid(10.0,X1,42.95,43.07,H);
  sb(10.37,11.13,SF,2.23,42.98,43.05,"#f7f6f2");for(const[y0,y1]of[[1.3,2.1],[SF+.15,1.15]])sb(10.47,11.03,y0,y1,42.968,42.98,"#e7e5df");
  so(G.sph,C(M.t(11.02,1.1,42.955),M.s(.05,.05,.05)),"#b9b4aa");
  tag(10.75,1.98,42.955,Math.PI,.42,.1,cvT(256,64,(x,w,h)=>{x.fillStyle="#fff";x.fillRect(0,0,w,h);x.fillStyle="#222";x.font="700 30px Inter, Arial";x.textAlign="center";x.textBaseline="middle";x.fillText("STOCKROOM",w/2,h/2+1)}));
  const shoe=(x,y,z,c,sole)=>sneakW((g,m,cc)=>so(g,m,cc),C(M.t(x,y,z),M.ry(Math.PI)),c,sole,c==="#101012"?"#f2f2f2":c==="#f4f4f0"?"#c9c9c9":"#8a6a1e");
  if(!V.jobs){
  // --- T-Shirts (linke Wand) ---
  const tee=(x,z,c,face,front)=>{sb(x-.012,x+.012,1.2,1.82,z-.24,z+.24,c);for(const q of[-1,1])so(G.box,C(M.t(x,1.7,z+q*.31),M.rx(-q*.55),M.s(.024,.16,.2)),c);
   sb(x-.004,x+.004,1.8,1.835,z-.22,z+.22,"#5a3a22");so(G.cyl,segM([x,1.835,z],[x,1.93,z],.005),"#999");
   if(front)so(G.quad,C(M.t(x+face*.0135,1.63,z),M.ry(face*Math.PI/2),M.s(.3,.075,1)),c==="#f2f2ee"?[.05,.05,.06]:[1,1,1],{tex:LOGO,tr:1})};
  sb(10.95,11.34,.88,.92,38.8,42.0,OAK);for(const z of[38.9,41.9])sb(11.24,11.34,.6,.88,z-.02,z+.02,BLK);
  WARE.slice(0,3).forEach(w=>{so(G.cyl,segM([11.34,1.93,w.z],[10.88,1.93,w.z],.012),BLK);[11.24,11.12,11.0].forEach((x,i)=>tee(x,w.z,w.hc,-1,i===2));
   for(let k=0;k<5;k++)sb(11.0,11.3,.92+k*.055,.92+k*.055+.05,w.z-.17,w.z+.17,w.hc)});
  tag(X1-.19,2.45,40.4,-Math.PI/2,1.3,.325,secT("T-SHIRTS",V.price[0]));solid(10.9,X1,38.85,42.0,2.0);
  // --- Jeans (rechte Wand) ---
  const jeans=(x,z,c)=>{sb(x-.014,x+.014,1.72,1.88,z-.2,z+.2,c);sb(x-.014,x+.014,.9,1.72,z-.2,z-.015,c);sb(x-.014,x+.014,.9,1.72,z+.015,z+.2,c);
   sb(x-.016,x+.016,1.86,1.89,z-.2,z+.2,"#2a2a2a");so(G.cyl,segM([x,1.89,z],[x,1.98,z],.005),"#999")};
  sb(X0+.16,3.55,.34,.38,40.04,43.44,OAK);for(const z of[40.14,43.34])sb(X0+.16,3.26,.12,.34,z-.02,z+.02,BLK);
  WARE.slice(3,6).forEach(w=>{so(G.cyl,segM([X0+.16,1.98,w.z],[3.63,1.98,w.z],.012),BLK);[3.27,3.39,3.51].forEach(x=>jeans(x,w.z,w.hc));
   for(let k=0;k<4;k++)sb(3.2,3.5,.38+k*.06,.38+k*.06+.055,w.z-.18,w.z+.18,w.hc)});
  tag(X0+.19,2.45,41.74,Math.PI/2,1.3,.325,secT("JEANS",V.price[1]));solid(X0,3.63,39.99,43.49,2.0);/* mittig zwischen Kasse und Baum */
  // --- Sneaker-Regal (Rückwand) ---
  for(const y of[.75,1.2,1.65]){sb(5.0,9.6,y-.03,y,44.0,Z1-.16,OAK);for(const x of[5.05,7.3,9.55])sb(x-.02,x+.02,y-.12,y-.03,44.25,Z1-.16,BLK);
   for(const w of[WARE[6],WARE[7]])for(const o of[-.9,-.45,0,.45,.9])for(const s of[-1,1])shoe(w.x+o+s*.055,y,44.17,w.hc,w.cn==="black"?"#0b0b0c":"#f7f7f3")}
  tag(7.3,2.3,Z1-.19,Math.PI,1.95,.35,secT("SNEAKERS",V.price[2],712));solid(4.95,9.65,44.0,Z1,2.0);
  }
  // --- Spiegel, Pflanzen ---
  so(G.cyl,C(M.t(9.985,1.3,43.75),M.rz(Math.PI/2),M.s(1.3,.03,.62)),"#b08a3e");so(G.cyl,C(M.t(9.968,1.3,43.75),M.rz(Math.PI/2),M.s(1.2,.012,.53)),[.78,.83,.88]);
  const plant=(x,z,s)=>{const ph=.42*s,top=SF+ph;so(G.cyl,C(M.t(x,SF+ph/2,z),M.s(.38*s,ph,.38*s)),"#e6e2da");so(G.cyl,C(M.t(x,top-.02,z),M.s(.34*s,.03,.34*s)),"#3a2a1c");
   const T0=[x,top-.02,z],T1=[x+.03*s,SF+1.25*s,z-.02*s];so(G.cyl,segM(T0,T1,.028*s),"#5b4632");const r=R(Math.round(x*10+z));
   for(let i=0;i<4;i++){const a=i*1.7+r(),y=SF+(.85+i*.1)*s,e=[x+Math.cos(a)*.2*s,y+.18*s,z+Math.sin(a)*.2*s];so(G.cyl,segM([x+.01*s,y,z],e,.014*s),"#5b4632")}
   for(let i=0;i<16;i++){const a=r()*6.28,d=(.06+r()*.2)*s,y=SF+(1.0+r()*.55)*s;so(SPL,C(M.t(x+Math.cos(a)*d,y,z+Math.sin(a)*d),M.s(.26*s,.21*s,.26*s)),i%3?"#2f5a2a":"#3d7034")}CP([x-.22*s,x+.22*s,z-.22*s,z+.22*s,1.4])};
  plant(3.55,44.0,1.4);/* hinten rechts in der Ecke */
  // --- Sitzecke vorne links ---
  sb(10.2,11.3,SF,SF+.012,37.72,38.82,"#c8b48c");
  {const m=C(M.t(10.85,SF,38.25),M.ry(-1.05)),p=(mm,c)=>so(G.box,C(m,mm),c);p(C(M.t(0,.42,0),M.s(.62,.13,.6)),"#ece6da");p(C(M.t(0,.75,-.27),M.rx(-.12),M.s(.62,.55,.1)),"#ece6da");
   for(const s of[-1,1]){p(C(M.t(s*.33,.58,0),M.s(.06,.06,.58)),"#8a6a45");for(const q of[-1,1])p(C(M.t(s*.27,.18,q*.24),M.s(.04,.36,.04)),"#8a6a45")}}
  so(G.cyl,C(M.t(10.42,SF+.5,38.62),M.s(.36,.03,.36)),OAK);so(G.cyl,C(M.t(10.42,SF+.25,38.62),M.s(.04,.5,.04)),BLK);
  CP([10.2,11.35,37.7,38.85,.95]);
  if(!V.jobs){
  // --- Mitteltisch mit gefalteter Ware + runder Ständer ---
  {const tx=7.9,tz=40.9;sb(tx-.6,tx+.6,.86,.9,tz-.5,tz+.5,OAK);sb(tx-.5,tx+.5,.38,.42,tz-.4,tz+.4,OAK);for(const x of[tx-.54,tx+.54])for(const z of[tz-.44,tz+.44])sb(x-.025,x+.025,SF,.86,z-.025,z+.025,BLK);
   V.tbl.map((c,i)=>[c,[-.42,-.12,.18,.44][i]]).forEach(([c,o])=>{for(let k=0;k<4;k++)sb(tx+o-.11,tx+o+.11,.9+k*.05,.9+k*.05+.046,tz-.15,tz+.15,c)});
   V.tbl2.map((c,i)=>[c,[-.35,0][i]]).forEach(([c,o])=>{for(let k=0;k<3;k++)sb(tx+o-.14,tx+o+.14,.42+k*.06,.42+k*.06+.055,tz-.2,tz+.2,c)});shoe(tx+.3,.42,tz,ITEMS[V.shoes[0]].hc,"#f7f7f3");shoe(tx+.41,.42,tz,ITEMS[V.shoes[0]].hc,"#f7f7f3");
   solid(tx-.6,tx+.6,tz-.5,tz+.5,.95)}
  {const rx=5.6,rz=41.0;so(G.cyl,C(M.t(rx,SF+.45,rz),M.s(.05,.9,.05)),BLK);[[.3,.95,V.stand[0]],[.6,.75,V.stand[1]],[.9,.55,V.stand[2]]].forEach(([y,d,c])=>{so(G.cyl,C(M.t(rx,SF+y,rz),M.s(d,.03,d)),OAK);
   for(let k=0;k<4;k++){const a=k*Math.PI/2+y;for(let j=0;j<2;j++)sb(rx+Math.cos(a)*d*.3-.1,rx+Math.cos(a)*d*.3+.1,SF+y+.015+j*.05,SF+y+.06+j*.05,rz+Math.sin(a)*d*.3-.08,rz+Math.sin(a)*d*.3+.08,c)}});CP([rx-.48,rx+.48,rz-.48,rz+.48,1.1])}
  }
  // --- Kasse (rechts vorne) ---
  {const x0=4.3,x1=4.9,z0=38.65,z1=39.75;sb(x0,x1,SF,1.0,z0,z1,OAK);sb(x0-.03,x1+.03,1.0,1.04,z0-.03,z1+.03,"#1a1a1a");
   sb(4.62,4.68,1.04,1.12,39.05,39.2,BLK);sb(4.66,4.7,1.12,1.42,38.9,39.35,BLK);so(G.quad,C(M.t(4.655,1.27,39.125),M.ry(-Math.PI/2),M.s(.41,.26,1)),"#9cc1f0",{unlit:1});
   sb(4.4,4.55,1.04,1.07,39.4,39.55,"#2a2a2a");sb(4.65,4.85,1.04,1.32,39.45,39.65,"#c89a62");so(G.quad,C(M.t(4.855,1.2,39.55),M.ry(Math.PI/2),M.s(.17,.045,1)),[.1,.1,.1],{tex:LOGO,tr:1});
   solid(x0-.03,x1+.03,z0-.03,z1+.03,1.05);CP([3.55,4.05,38.9,39.45,2])}
  const MQX=V.jobs?[]:[8.1,6.6,5.1];if(!V.jobs){
  // --- Schaufenster mit 3 Puppen ---
  sb(X0+.15,8.95,SF,SF+.15,Z0+.16,38.35,"#f4f3ef");CP([X0,9.0,Z0,38.35,SF+.15]);for(const x of MQX)CP([x-.22,x+.22,37.75,38.2,2]);
  }
  let JT=null,CT=null;if(V.jobs){/* große Kreidetafel (Inhalt wird im Spiel gezeichnet) + Rückstell-Uhr darüber */const bx=7.25,bz=Z1-.165,BW=3.6,BH=1.8;
   sb(bx-BW/2-.08,bx+BW/2+.08,1.65-BH/2-.08,1.65+BH/2+.08,bz-.03,bz,"#6b4a2b");sb(bx-BW/2,bx+BW/2,1.65-BH/2-.12,1.65-BH/2-.08,bz-.09,bz,"#6b4a2b");
   const jc=document.createElement("canvas");jc.width=1024;jc.height=512;JT={c:jc,t:tex(jc)};so(G.quad,C(M.t(bx,1.65,bz-.032),M.ry(Math.PI),M.s(BW,BH,1)),[1,1,1],{tex:JT.t,unlit:1});
   const cc=document.createElement("canvas");cc.width=512;cc.height=128;CT={c:cc,t:tex(cc)};sb(bx-.78,bx+.78,2.7,3.1,bz-.05,bz,"#141414");so(G.quad,C(M.t(bx,2.9,bz-.052),M.ry(Math.PI),M.s(1.5,.375,1)),[1,1,1],{tex:CT.t,unlit:1});
   so(G.cyl,segM([bx-.6,3.1,bz-.025],[bx-.6,3.19,bz-.025],.01),"#333");so(G.cyl,segM([bx+.6,3.1,bz-.025],[bx+.6,3.19,bz-.025],.01),"#333")}
  CARBOX0.push([X0-.3+DX,X1+.3+DX,Z0-.3,Z1+.3]);
  WARE.forEach(w=>w.x+=DX);
  return{V,L,WARE,LOGO,SF,JT,CT,BOARD:V.jobs?{x:7.25+DX,z:Z1-.17}:null,MQX:MQX.map(x=>x+DX),CLERK:[3.8+DX,39.15],SGX:SGX+DX,shopIn:(x,z)=>x>X0+DX&&x<X1+DX&&z>Z0&&z<Z1,inside:(x,z)=>x>X0+DX+.15&&x<X1+DX-.15&&z>Z0+.15&&z<Z1-.15,
   LTS:[[4.6,2.85,39.3,.5],[7.0,2.85,39.3,.5],[9.5,2.85,39.3,.45],[4.6,2.85,42.3,.5],[7.0,2.85,42.3,.55],[9.5,2.85,41.8,.45],[6.6,2.6,38.0,.8],[10.7,2.7,43.7,.2],[7.3,2.6,43.9,.55],[10.9,2.4,38.3,.3]].map(q=>[q[0]+DX,q[1],q[2],q[3]])}};
 /* Reihenfolge von der Straße: Casino · clothing & co · get rich (mittig gegenüber dem Museum) · deluxe */
 const SHOPS=[mkShop(1.15,SHOPV[0]),mkShop(-16.05,SHOPV[1]),mkShop(-7.45,SHOPV[2])],SHOP=SHOPS[0],shopAt=(x,z)=>SHOPS.find(S=>S.shopIn(x,z));
 // Lichter (xyz + Stärke): 0…9 innen, 10…15 außen. Kein Licht mehr in der Raummitte.
 const LT=[[X(5.6),2.9,Z(1.65),1.4],[X(10.1),2.8,Z(1.45),1.2],[X(14.55),2.9,Z(1.0),1.3],[X(3.3),2.5,Z(8),1.0],[X(3.3),2.5,Z(11.2),1.0],[X(9.35),1.5,Z(13.55),.8],[X(15.4),2.8,Z(7.6),.7],[X(15.2),3.3,Z(12.3),.9],[0,-50,0,0],[X(.6),2.4,Z(9.6),.9],
  [DC,3.55,33.1,1.6],[28.55,2.75,33.5,.55],[26.15,2.75,33.5,.55],[23.85,2.75,33.5,.55],[21.5,2.75,33.5,.55],[19.05,2.75,33.5,.55]];
 const LTF=new Float32Array(LT.map(q=>[q[0],q[1],q[2]+DZ,q[3]]).flat());
 const SHOP_TK=[5.0,4.5,3.5];/* Figuren im Laden: gegen das blaue Nachtlicht der Hauptszene ausgleichen */
 const LTSS=SHOPS.map(S=>new Float32Array(S.LTS.concat([[S.SGX,3.95,37.5-.7,1.3]],LT.slice(11,16).map(q=>[q[0],q[1],q[2]+DZ,q[3]])).flat()));
 const TXI=new Map(),bakeList=list=>{const out=[],groups=new Map();for(const q of list){if(q.tex&&!TXI.has(q.tex))TXI.set(q.tex,TXI.size);const k=(q.tex?"t"+TXI.get(q.tex):"")+"|"+[...q.c].map(v=>v.toFixed(3)).join()+"|"+(q.unlit?1:0)+(q.tr?1:0)+(q.ext?1:0)+"|"+(q.a??1);(groups.get(k)||groups.set(k,[]).get(k)).push(q)}
  for(const L of groups.values()){let P=[],N=[],U=[],Ix=[];const flush=()=>{if(Ix.length){const g=mk(P,N,U,Ix);delete g.raw;out.push({g,m:I,nm:new Float32Array([1,0,0,0,1,0,0,0,1]),c:L[0].c,tex:L[0].tex,unlit:L[0].unlit,tr:L[0].tr,a:L[0].a,ext:L[0].ext})}P=[];N=[];U=[];Ix=[]};
   for(const q of L){const r=q.g.raw,m=q.m,nm=nmat(m),vc=r.P.length/3;if(P.length/3+vc>65000)flush();const b0=P.length/3;
    for(let i=0;i<vc;i++){const x=r.P[i*3],y=r.P[i*3+1],z=r.P[i*3+2];P.push(m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]);const a=r.N[i*3],b=r.N[i*3+1],c=r.N[i*3+2];N.push(nm[0]*a+nm[3]*b+nm[6]*c,nm[1]*a+nm[4]*b+nm[7]*c,nm[2]*a+nm[5]*b+nm[8]*c);U.push(r.Uv[i*2],r.Uv[i*2+1])}
    for(const ix of r.I)Ix.push(ix+b0)}flush()}return out};
 const DR=bakeList(CL.concat(CLT)),RB=bakeList(ROT),DRSS=SHOPS.map(S=>bakeList(S.L));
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
 const api={tables:TABLES,seats:SEATS,shoe:(D,m,k,TK,ex)=>{const t=c=>TK?[c[0]*TK[0],c[1]*TK[1],c[2]*TK[2]]:c;/* Kapsel-Raum: y vorn, z unten → Modell-Raum */const Q=new Float32Array([1,0,0,0, 0,0,-1,0, 0,1,0,0, 0,-.01,.065,1]);sneakW((g,mm,c)=>D.push({g,m:mm,c:t(c),...ex}),M.mul(m,Q),k.up,k.sole,k.acc)},shopIn:(x,z)=>!!shopAt(x,z),shopRoof:(x,z)=>3.55+3.1*Math.max(0,1-Math.abs(z-41)/3.5)+.1,tintAt:(x,z,y)=>shopAt(x,z)&&y<3?SHOP_TK:null,inFoot:(x,z)=>x>XL&&x<XR&&z>34+DZ&&z<48.5+DZ,
  roofY:(x,z)=>E0+(1-Math.max(Math.abs(x-AX)/HX,Math.abs(z-DZ-AZ)/HZ))*(AY-E0),
  seated:()=>ST.i>=0,sitK:()=>ST.k,drop:()=>ST.i>=0||ST.k>0?(.9-SEATS[Math.max(0,ST.i)].h)*ST.k:0,
  label:()=>near===-7&&api.cand>=0?"sit down · "+SEATS[api.cand].lab:"",cand:-1,
  step(dt){const want=Math.hypot(P.x-DC,P.z-34-DZ)<2.7&&P.y<2.5?1:0;DOOR.k+=(want-DOOR.k)*Math.min(1,dt*(want?5:3));const open=DOOR.k>.55;DOOR.col[0]=open?1e4:DX0;DOOR.col[1]=open?1e4:DX1;
   ST.k+=((ST.i>=0?1:0)-ST.k)*Math.min(1,dt*7);GAME.step(dt)},
  near(){api.cand=-1;if(!inside(P.x,P.z)||P.y>FY+.5)return;let best=9;SEATS.forEach((s,i)=>{const d=Math.hypot(P.x-s.x,P.z-s.z)-(s.kind==="sofa"?.45:0);if(d<1.05&&d<best){best=d;api.cand=i}});if(api.cand>=0)near=-7},
  eyeOf(s){const f=[Math.sin(s.yaw),Math.cos(s.yaw)],rl=s.tid==="roulette";return[s.x+f[0]*(rl?.3:.24),FY+s.h+(rl?1.28:1.0),s.z+f[1]*(rl?.3:.24)]},
  sit(){const s=SEATS[api.cand];if(!s)return;ST.i=api.cand;ST.t0=performance.now();ST.bv=undefined;ST.b0=0;ST.be=null;ST.e0=CAMV?CAMV.e.slice():null;ST.T0=CAMV?CAMV.T.slice():null;P.x=s.x;P.z=s.z;P.y=FY;P.yaw=s.yaw;P.moving=false;vy=0;FP=0;keys.clear();
   const e=api.eyeOf(s),d=[s.look[0]-e[0],s.look[1]-e[1],s.look[2]-e[2]],l=Math.hypot(...d);cy=Math.atan2(-d[0],-d[2]);cp=Math.asin(Math.max(-1,Math.min(1,-d[1]/l)));window.__cpmin=-.75;GAME.onSit(s)},
  stand(){const s=SEATS[ST.i];GAME.onStand(s);ST.i=-1;if(!TOUCH&&!modal)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}/* Maus wieder weg zum Umschauen */window.__cpmin=undefined;const f=[Math.sin(s.yaw),Math.cos(s.yaw)],r=[f[1],-f[0]];
   const cand=(s.kind==="sofa"?[[f,.95],[f,1.3],[r,1.1],[r,-1.1]]:[[f,-.85],[f,-1.2],[r,.85],[r,-.85],[f,1.1]]).map(([d,k])=>[s.x+d[0]*k,s.z+d[1]*k]);
   const free=([x,z])=>inside(x,z)&&!COL0.some(b=>b.length>4&&b[4]>FY+.3&&x>b[0]-.42&&x<b[1]+.42&&z>b[2]-.42&&z<b[3]+.42);
   const pt=cand.find(free)||cand.find(([x,z])=>inside(x,z))||[s.x,s.z];P.x=pt[0];P.z=pt[1];P.y=FY;collide();
   if(!inside(P.x,P.z)){P.x=s.x;P.z=s.z}/* nie außerhalb des Casinos landen */cy=s.yaw+Math.PI;cp=.12;camD=3},
  key(){if(ST.i<0&&GAME.shopKey())return true;if(ST.i>=0){api.stand();return true}if(near===-7&&api.cand>=0){api.sit();return true}return false},
  seatStep(dt){P.moving=false;FP=0;const pe=$("prompt");pe.hidden=!!modal||GAME.ui();pe.innerHTML=TOUCH?"":"<kbd>E</kbd>";pe.append("stand up");$("eBtn").hidden=!(TOUCH&&!modal);if(TOUCH){$("eBtn").textContent="Stand";$("flyBtn").hidden=true}ambSet(false)},
  boardCam(s){/* Blick auf das ganze Wettfeld: Abstand so gewählt, dass alle 4 Ecken ins Bild passen */
   const c=[RLT.x,FY+.887,RLT.z-.3],hx=s.x-c[0],hz=(s.z-c[2])*.3,hl=Math.hypot(hx,hz)||1,el=1.0,dir=[hx/hl*Math.cos(el),Math.sin(el),hz/hl*Math.cos(el)];
   const asp=Math.max(.3,cv.clientWidth/Math.max(1,cv.clientHeight)),ty=Math.tan(.475),tx=ty*asp,K=[[-.62,-.98],[.62,-.98],[-.62,.98],[.62,.98]].map(([a,b])=>[c[0]+a,c[1]+.02,c[2]+b]);
   const T=[c[0]-dir[0]*.12/Math.cos(el)*Math.cos(el),c[1],c[2]-dir[2]*.12];/* Ziel leicht zum Spieler hin, damit das Feld über der Knopfleiste sitzt */
   const fits=d=>{const e=[c[0]+dir[0]*d,c[1]+dir[1]*d,c[2]+dir[2]*d],f=[T[0]-e[0],T[1]-e[1],T[2]-e[2]],fl=Math.hypot(...f);f[0]/=fl;f[1]/=fl;f[2]/=fl;
    let r=[-f[2],0,f[0]];const rl=Math.hypot(...r)||1;r=r.map(v=>v/rl);const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];
    return K.every(p=>{const v=[p[0]-e[0],p[1]-e[1],p[2]-e[2]],z=v[0]*f[0]+v[1]*f[1]+v[2]*f[2];if(z<.35)return false;const x=(v[0]*r[0]+v[1]*r[1]+v[2]*r[2])/z,y=(v[0]*u[0]+v[1]*u[1]+v[2]*u[2])/z;return Math.abs(x)<tx*.92&&y<ty*.86&&y>-ty*.62})};
   let lo=.6,hi=7;for(let k=0;k<18;k++){const m=(lo+hi)/2;if(fits(m))hi=m;else lo=m}
   return{e:[c[0]+dir[0]*hi,Math.min(CEIL-.3,c[1]+dir[1]*hi),c[2]+dir[2]*hi],T}},
  cam(){const r=api.cam0();if(!r)return r;const s=SEATS[ST.i],bv=s.tid==="roulette"&&GAME.rBoard(),now=performance.now();
   if(bv!==ST.bv){if(ST.bv!==undefined||bv){ST.b0=now;ST.be=CAMV?CAMV.e.slice():r.e;ST.bT=CAMV?CAMV.T.slice():r.T}
    if(!bv&&CAMV){/* zurück zum freien Blick: Blickrichtung übernehmen */const d=[CAMV.T[0]-CAMV.e[0],CAMV.T[1]-CAMV.e[1],CAMV.T[2]-CAMV.e[2]],l=Math.hypot(...d);cy=Math.atan2(-d[0],-d[2]);cp=Math.max(-.15,Math.min(1.05,Math.asin(-d[1]/l)));ST.b0=now}
    ST.bv=bv}
   const tgt=bv?api.boardCam(s):(ST.i>=0?api.cam0():r),k=ST.b0?ease((now-ST.b0)/(bv?1100:700)):1;if(k>=1||!ST.be)return tgt;
   return{e:tgt.e.map((v,i)=>ST.be[i]+(v-ST.be[i])*k),T:tgt.T.map((v,i)=>ST.bT[i]+(v-ST.bT[i])*k)}},
  cam0(){if(ST.i<0)return null;const s=SEATS[ST.i],base=s.yaw+Math.PI;let d=Math.atan2(Math.sin(cy-base),Math.cos(cy-base));d=Math.max(-1.75,Math.min(1.75,d));cy=base+d;
   const e=api.eyeOf(s),L=[-Math.sin(cy)*Math.cos(cp),-Math.sin(cp),-Math.cos(cy)*Math.cos(cp)],T=[e[0]+L[0],e[1]+L[1],e[2]+L[2]],k=ease((performance.now()-ST.t0)/600);
   if(!ST.e0||k>=1)return{e,T};return{e:e.map((v,i)=>ST.e0[i]+(v-ST.e0[i])*k),T:T.map((v,i)=>ST.T0[i]+(v-ST.T0[i])*k)}},
  ceil:(q)=>inside(q[0],q[2])&&P.y<WH&&q[1]>CEIL-.25||shopAt(q[0],q[2])&&shopAt(P.x,P.z)&&P.y<3&&q[1]>2.95,
  draw(vpm,eye,t){if(p3===null)prep();if(!p3)return;const dx=eye[0]-21,dz=eye[2]-41.25-DZ;if(dx*dx+dz*dz>200*200)return;
   gl.useProgram(p3);gl.uniformMatrix4fv(U3.uVP,false,vpm);gl.uniform3fv(U3.uEye,eye);
   const k=ease(DOOR.k),dyn=[];for(const[hx,sg]of[[DX1,1],[DX0,-1]]){const W=C(M.t(hx,FY,34.02+DZ),M.ry(sg*k*1.45)),hw=(DX1-DX0)/2;dyn.push([glass,C(W,M.t(-sg*(hw-.02),1.37,0),M.s(hw-.08,2.66,.035))]);
    for(const y of[.05,2.69])dyn.push([handle,C(W,M.t(-sg*(hw-.02),y,0),M.s(hw-.04,.09,.055))]);for(const ex of[.04,hw-.03])dyn.push([handle,C(W,M.t(-sg*ex,1.37,0),M.s(.05,2.72,.055))]);dyn.push([handle,C(W,M.t(-sg*(hw-.17),1.25,-.06),M.s(.03,.8,.03))]);dyn.push([handle,C(W,M.t(-sg*(hw-.17),1.25,.06),M.s(.03,.8,.03))])}
   const WR=C(M.t(RW.x,RW.y,RW.z),M.ry(GAME.rotor()));for(const q of RB)dyn.push([q,M.mul(WR,q.m)]);for(const q of GAME.dyn(t))dyn.push(q);
   gl.disable(gl.BLEND);for(const q of DR)if(!q.tr)draw1(q,q.m);DRSS.forEach((DRS,i)=>{gl.uniform4fv(U3.uL,LTSS[i]);for(const q of DRS)if(!q.tr)draw1(q,q.m)});gl.uniform4fv(U3.uL,LTF);for(const[q,m]of dyn)if(!q.tr)draw1(q,m);
   gl.enable(gl.BLEND);gl.depthMask(false);for(const q of DR)if(q.tr)draw1(q,q.m);DRSS.forEach((DRS,i)=>{gl.uniform4fv(U3.uL,LTSS[i]);for(const q of DRS)if(q.tr)draw1(q,q.m)});gl.uniform4fv(U3.uL,LTF);for(const[q,m]of dyn)if(q.tr)draw1(q,m);gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(pr)}};

 // ===== Spiele (Demo): Guthaben, Bar, Blackjack, Roulette, Personal =====
 // Alles läuft im Browser. Roulette ist für alle gleich (Runde + Ergebnis aus der gemeinsamen Serverzeit),
 // Blackjack spielt jeder Platz eine eigene Hand gegen den Dealer. Andere Spieler sehen Sitz, Drinks, Karten und Chips
 // über zusätzliche Zahlen im normalen Positions-Paket (alte Clients ignorieren sie).
 const GAME=(()=>{
  const now=()=>performance.now()/1000;
  // --- Guthaben ---
  let bal=5000;try{const v=localStorage.getItem("flomado_bal");if(v!==null&&isFinite(+v))bal=Math.max(0,+v)}catch(e){}
  const css=document.createElement("style");css.textContent=`.balTxt{position:fixed;left:calc(var(--sal) + 24px);top:calc(var(--sat) + 64px);color:#fff;font:600 14px Inter,sans-serif;letter-spacing:.02em;text-shadow:0 1px 3px rgba(0,0,0,.95),0 0 10px rgba(0,0,0,.6);pointer-events:none;z-index:4}
  body.pre .balTxt,body.introLock .balTxt{visibility:hidden}
  @media(max-width:600px){.balTxt{top:calc(var(--sat) + 56px);font-size:13px}}
  .casUI{position:fixed;left:50%;bottom:calc(var(--sab) + 12px - var(--gb));transform:translateX(-50%);z-index:6;display:flex;flex-direction:column;align-items:center;gap:8px;width:max-content;max-width:calc(100vw - 24px)}
  .casUI .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
  .casUI button:disabled{opacity:.4;filter:grayscale(1);cursor:default}
  .casUI .st{background:rgba(10,11,14,.82);color:#fff;padding:8px 16px;border-radius:999px;font-size:14px;letter-spacing:.02em;text-align:center;white-space:nowrap}.shopBar .row,.jobBar .row{flex-wrap:nowrap;align-items:center}.jobBar{gap:6px}.jobV{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center}.jvBox{position:relative;width:min(760px,94vw);background:#1d2a24;border:10px solid #6b4a2b;border-radius:6px;padding:18px 26px 22px;color:#f2f2ea;font-family:Inter,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.6)}.jvBox h2{margin:0 0 8px;text-align:center;font:700 36px Inter,sans-serif;letter-spacing:.08em}.jobV canvas.jvClk{position:static!important;inset:auto!important;display:block;margin:0 auto 14px;width:min(320px,70vw)!important;height:auto!important;border-radius:4px;z-index:auto!important;pointer-events:none}.jvX{position:absolute;top:8px;right:10px;background:none;border:0;color:#f2f2ea;font-size:24px;cursor:pointer}.jvRow{display:flex;align-items:center;gap:14px;padding:10px 0;border-top:1px solid rgba(255,255,255,.12)}.jvTxt{flex:1;display:grid;grid-template-columns:1fr auto;row-gap:2px}.jvTxt b{font-weight:600;font-size:17px}.jvTxt span{color:#f2c14e;font-weight:700;text-align:right}.jvTxt i{font-style:normal;font-size:13px;opacity:.65;grid-column:1/3}.jvRow.on i{color:#f2c14e;opacity:1}.jvRow.ok i{color:#9fd49a;opacity:1}.jvBtn{min-width:96px;background:#fff!important;color:#111!important;font-weight:700}.jvBtn:disabled{opacity:.55}.jvBonus{margin-top:12px;text-align:center;color:#f2c14e;font-weight:600}.jobHud{position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:20;background:rgba(0,0,0,.55);color:#fff;font:600 15px Inter,sans-serif;padding:7px 16px;border-radius:999px;pointer-events:none;white-space:nowrap}body.casModal .jobHud,body.casModal .jobBar{display:none!important}.casUI .buyB{background:#fff!important;color:#111!important;font-weight:700}.casUI .st.big{font-size:28px;font-weight:600;padding:9px 24px}
  .casUI .chip{width:46px;height:46px;min-height:46px;padding:0;justify-content:center;border-radius:50%;font:700 13px Inter,sans-serif;color:#fff;border:3px dashed rgba(255,255,255,.8);box-shadow:0 2px 8px rgba(0,0,0,.35)}
  .casUI .chip.on{outline:3px solid #fff;outline-offset:2px}
  .rlB{display:grid;grid-template-columns:repeat(14,1fr);gap:2px;background:#0f4a2e;padding:6px;border-radius:12px;border:2px solid #c9a14a;width:min(620px,94vw)}
  .rlB div{color:#fff;font:600 12px Inter,sans-serif;text-align:center;padding:6px 0;border-radius:4px;cursor:pointer;position:relative;user-select:none;-webkit-user-select:none;border:1px solid rgba(233,226,201,.35)}
  .rlB{position:relative}.rlB .mk{position:absolute;transform:translate(-50%,-50%);min-width:22px;height:22px;border-radius:50%;background:#fff;color:#111;font:700 10px Inter,sans-serif;display:flex;align-items:center;justify-content:center;border:3px dashed #c81e1e;pointer-events:none;padding:0 2px;cursor:default;box-shadow:0 1px 4px rgba(0,0,0,.5)}
  .leaveTxt{position:fixed;left:50%;bottom:calc(var(--sab) + 110px - var(--gb));transform:translateX(-50%);z-index:6;color:#fff;font:500 14px Inter,sans-serif;letter-spacing:.02em;text-shadow:0 1px 4px rgba(0,0,0,.95),0 0 10px rgba(0,0,0,.6);pointer-events:none;white-space:nowrap}
  .rlRes{position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);z-index:5;display:flex;flex-direction:column;align-items:center;gap:12px;pointer-events:none;animation:rlIn .45s ease}
  .rlRes .num{width:120px;height:120px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font:800 56px Inter,sans-serif;border:5px solid #c9a14a;box-shadow:0 10px 40px rgba(0,0,0,.55),inset 0 0 0 6px rgba(255,255,255,.12)}
  .rlRes .txt{color:#fff;font:700 20px Inter,sans-serif;letter-spacing:.02em;text-shadow:0 2px 6px rgba(0,0,0,.95),0 0 14px rgba(0,0,0,.7);text-align:center;white-space:nowrap}
  @keyframes rlIn{from{opacity:0;transform:translate(-50%,-50%) scale(.8)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
  @media(max-height:460px){.rlRes{top:36%;gap:6px}.rlRes .num{width:80px;height:80px;font-size:38px;border-width:4px}.rlRes .txt{font-size:15px}}
  body.casModal .casUI,body.casModal .rlRes,body.casModal .leaveTxt,body.casModal .balTxt{display:none!important}
  @media(max-height:460px){.rlB div{padding:3px 0;font-size:10px}.casUI{gap:5px}.casUI .chip{width:38px;height:38px;min-height:38px;font-size:11px}.casUI button{min-height:36px;padding:7px 13px;font-size:13px}.casUI .st{padding:6px 12px;font-size:12px}.casUI .st.big{font-size:24px;padding:7px 18px}}`;document.head.append(css);
  const balEl=document.createElement("div");balEl.className="balTxt";document.body.append(balEl);
  const setBal=v=>{bal=Math.max(0,Math.round(v));balEl.textContent="balance: "+bal+" $";try{localStorage.setItem("flomado_bal",String(bal))}catch(e){}};setBal(bal);
  const ui=document.createElement("div");ui.className="casUI";ui.hidden=true;document.body.append(ui);
  /* Roulette-Ergebnis groß in der Bildmitte (für Spieler am Tisch und Zuschauer daneben) */
  const res=document.createElement("div");res.className="rlRes";res.hidden=true;res.innerHTML='<div class="num"></div><div class="txt"></div>';document.body.append(res);
  const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
  const btn=(txt,fn,cls)=>{const b=el("button",cls||"ghost",txt);b.tabIndex=-1;b.onmousedown=e=>e.preventDefault();b.onclick=e=>{e.stopPropagation();fn();b.blur()};return b};
  const CHIPS=[[5,"#c81e1e"],[10,"#1e4ec8"],[25,"#1f8a3a"],[50,"#e07a10"],[100,"#6e0f4f"]];
  const chipCol=Object.fromEntries(CHIPS.map(([v,c])=>[v,hex(c)]));
  let mode="",sig="";const UI={};
  // --- Karten (Atlas: 52 Karten + Rückseite) ---
  const SUITS=["♠","♥","♦","♣"],RANKS=["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  const cardT=cvT(1024,512,(x)=>{for(let c=0;c<53;c++){const ox=(c%16)*64,oy=Math.floor(c/16)*96;x.save();x.translate(ox,oy);x.fillStyle=c<52?"#fbfaf4":"#7a1020";x.beginPath();if(x.roundRect)x.roundRect(2,2,60,92,7);else x.rect(2,2,60,92);x.fill();
    if(c<52){const su=Math.floor(c/13),r=c%13;x.fillStyle=su===1||su===2?"#c8102e":"#111";x.textAlign="center";x.font="700 17px Georgia";x.fillText(RANKS[r],13,21);x.font="15px Arial";x.fillText(SUITS[su],13,37);x.font="36px Arial";x.fillText(SUITS[su],34,70)}
    else{x.strokeStyle="#e9d9a0";x.lineWidth=2;x.strokeRect(8,8,48,80);for(let i=-6;i<10;i++){x.beginPath();x.moveTo(8,8+i*10);x.lineTo(56,32+i*10);x.stroke()}x.fillStyle="#7a1020";x.fillRect(0,0,64,7);x.fillRect(0,89,64,7)}x.restore()}});
  const CW=.1,CH=.14,cardG=[...Array(53)].map((_,c)=>{const u0=(c%16)*64/1024,u1=u0+64/1024,vt=1-Math.floor(c/16)*96/512,vb=vt-96/512;return mk([-CW/2,-CH/2,0,CW/2,-CH/2,0,CW/2,CH/2,0,-CW/2,CH/2,0],[0,0,1,0,0,1,0,0,1,0,0,1],[u0,vb,u1,vb,u1,vt,u0,vt],[0,1,2,0,2,3])});
  const cardM=(p,th,flip)=>C(M.t(p[0],p[1],p[2]),M.ry(th),M.rx(-Math.PI/2),M.s(Math.max(.02,Math.abs(Math.cos(flip||0))),1,1));
  const chipStack=(out,x,y,z,amt,spread)=>{let h=0,k=0;for(const[v]of[...CHIPS].reverse()){while(amt>=v&&k<14){amt-=v;out.push([{g:G.cyl,c:chipCol[v]},C(M.t(x+(spread?(k%3-1)*.002:0),y+.0035+h,z),M.s(.044,.007,.044))]);h+=.0075;k++}}};
  const fronts=(out,x,y,z,ang)=>{const t=[-Math.sin(ang),Math.cos(ang)];CHIPS.forEach(([v],i)=>{const o=(i-2)*.055;for(let k=0;k<4+(i%3);k++)out.push([{g:G.cyl,c:chipCol[v]},C(M.t(x+t[0]*o,y+.0035+k*.0075,z+t[1]*o),M.s(.044,.007,.044))])})};
  const pack=a=>{let v=0;for(let i=Math.min(a.length,7)-1;i>=0;i--)v=v*54+(a[i]+1);return v},unpack=v=>{const a=[];v=Math.round(v||0);while(v>0&&a.length<8){a.push(v%54-1);v=Math.floor(v/54)}return a};
  const cval=h=>{let s=0,a=0;for(const c of h){if(c>51)continue;const r=c%13;s+=r===0?11:r>=9?10:r+1;if(r===0)a++}while(s>21&&a){s-=10;a--}return s};
  // ====================== BLACKJACK ======================
  const BJ={seat:null,phase:"idle",bet:10,hands:[],bets:[],cur:0,dealer:[],holeUp:false,q:[],vis:[],msg:"",doneT:0,pulse:-9};
  const shoe=()=>[BJT.x+.98,FY+1.0,BJT.z-.12];
  const seatDir=s=>[Math.cos(s.a),Math.sin(s.a)];
  const handPos=(s,h,i,nh)=>{const d=seatDir(s),t=[-d[1],d[0]],off=nh>1?(h?.13:-.13):0,r=.96-i*.03;return[BJT.x+d[0]*r+t[0]*(off+i*.035),FY+.866+i*.0005,BJT.z+d[1]*r+t[1]*(off+i*.035)]};
  const dealerPos=i=>[BJT.x-.12+i*.11,FY+.866+i*.0005,BJT.z-.42];
  const give=(who,down)=>{const c=Math.floor(Math.random()*52);if(who==="d")BJ.dealer.push(c);else BJ.hands[who].push(c);
   BJ.vis.push({c,who,i:who==="d"?BJ.dealer.length-1:BJ.hands[who].length-1,t0:now(),from:dealerL?dealerL.slice():shoe(),down:!!down,fl:-9});BJ.pulse=now();return c};
  const sched=(dt,fn)=>{const at=now()+dt;BJ.q.push({at,fn});BJ.q.sort((a,b)=>a.at-b.at)};
  const deal=()=>{if(BJ.phase!=="bet"||!BJ.seat)return;const b=Math.min(100,BJ.bet,bal);if(b<5){BJ.msg="not enough balance";return}setBal(bal-b);
   BJ.hands=[[]];BJ.bets=[b];BJ.dealer=[];BJ.cur=0;BJ.holeUp=false;BJ.vis=[];BJ.phase="deal";BJ.msg="";
   sched(.2,()=>give(0));sched(.65,()=>give("d"));sched(1.1,()=>give(0));sched(1.55,()=>give("d",true));
   sched(2.0,()=>{const pv=cval(BJ.hands[0]),dv=cval(BJ.dealer);if(pv===21||dv===21){reveal();sched(.7,settle)}else BJ.phase="player"})};
  const reveal=()=>{BJ.holeUp=true;const v=BJ.vis.find(q=>q.who==="d"&&q.down);if(v){v.down=false;v.fl=now()}BJ.pulse=now()};
  const canSplit=()=>BJ.phase==="player"&&BJ.hands.length===1&&BJ.hands[0].length===2&&Math.min(10,BJ.hands[0][0]%13+1)===Math.min(10,BJ.hands[0][1]%13+1)&&bal>=BJ.bets[0];
  const canDouble=()=>BJ.phase==="player"&&BJ.hands[BJ.cur]&&BJ.hands[BJ.cur].length===2&&bal>=BJ.bets[BJ.cur];
  const next=()=>{if(BJ.cur<BJ.hands.length-1){BJ.cur++;if(BJ.hands[BJ.cur].length<2){BJ.phase="deal";sched(.35,()=>{give(BJ.cur);BJ.phase="player";if(cval(BJ.hands[BJ.cur])>=21)next()})}}else dealerTurn()};
  const hit=()=>{if(BJ.phase!=="player")return;give(BJ.cur);BJ.phase="deal";sched(.45,()=>{BJ.phase="player";if(cval(BJ.hands[BJ.cur])>=21)next()})};
  const stand=()=>{if(BJ.phase==="player")next()};
  const dbl=()=>{if(!canDouble())return;setBal(bal-BJ.bets[BJ.cur]);BJ.bets[BJ.cur]*=2;give(BJ.cur);BJ.phase="deal";sched(.55,next)};
  const split=()=>{if(!canSplit())return;setBal(bal-BJ.bets[0]);const h=BJ.hands[0];BJ.hands=[[h[0]],[h[1]]];BJ.bets=[BJ.bets[0],BJ.bets[0]];
   const v=BJ.vis.find(q=>q.who===0&&q.i===1);if(v){v.from=handPos(BJ.seat,0,1,1);v.who=1;v.i=0;v.t0=now()}BJ.phase="deal";sched(.4,()=>give(0));sched(.85,()=>give(1));sched(1.2,()=>{BJ.phase="player";BJ.cur=0;if(cval(BJ.hands[0])>=21)next()})};
  const dealerTurn=()=>{BJ.phase="dealer";sched(.35,reveal);const allBust=BJ.hands.every(h=>cval(h)>21);
   const step=()=>{if(!allBust&&cval(BJ.dealer)<17){give("d");sched(.6,step)}else sched(.5,settle)};sched(.9,step)};
  const settle=()=>{jobBJRound();let back=0;const dv=cval(BJ.dealer),dn=BJ.dealer.length===2&&dv===21,res=[];
   BJ.hands.forEach((h,i)=>{const pv=cval(h),b=BJ.bets[i],nat=BJ.hands.length===1&&h.length===2&&pv===21;
    if(pv>21)res.push("bust");else if(nat&&!dn){back+=b*2.5;res.push("blackjack!")}else if(dn&&!nat)res.push("dealer blackjack");else if(dv>21||pv>dv){back+=b*2;res.push("win")}else if(pv===dv){back+=b;res.push("push")}else res.push("lose")});
   setBal(bal+back);const net=back-BJ.bets.reduce((a,b)=>a+b,0);BJ.msg=res.join(" · ")+(net>0?" +"+net+" $":net<0?" "+net+" $":"");BJ.phase="done";BJ.doneT=now();
   sched(3.6,()=>{BJ.vis=[];BJ.hands=[];BJ.dealer=[];if(BJ.seat)BJ.phase="bet";else BJ.phase="idle"})};
  // ====================== ROULETTE ======================
  const RLEN=46,TB=30,TL=39,ORDR=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],REDS=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
  const RL={seat:null,chip:10,bets:new Map(),round:-1,paid:-1,msg:"",hover:-1,locked:false,lockN:-1};
  const tS=()=>ltT()/1000,rnd=n=>{let h=Math.imul((n|0)^0x9e3779b9,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;return(h>>>0)%37};
  const ET=10*(1-Math.exp(-(RLEN-TB)/4));
  const rState=()=>{const t=tS(),n=Math.floor(t/RLEN),u=t-n*RLEN;return{t,n,u}};
  const rotor=()=>{const{t,n,u}=rState();const e=u<TB?0:10*(1-Math.exp(-(u-TB)/4));return((.5*(t%(4*Math.PI*1e3))+((n%1e4)*ET)+e)%(Math.PI*2))};
  const pocketA=num=>{const i=ORDR.indexOf(num);return(i+.5)/37*Math.PI*2+Math.PI};
  const ballPos=()=>{const{n,u}=rState(),th=rotor();let phi,r,h;
   if(u<TB){phi=pocketA(rnd(n-1))-th;r=.205;h=.1}
   else if(u<TL){const k=TL-u;phi=pocketA(rnd(n))-th-1.25*k*k;r=k>1.6?.372:.205+(.167)*(k/1.6);h=k>1.6?.165:.1+.065*(k/1.6)+Math.abs(Math.sin(k*9))*.012*(k/1.6)}
   else{phi=pocketA(rnd(n))-th;r=.205;h=.1}return[RW.x+Math.cos(phi)*r,RW.y+h,RW.z+Math.sin(phi)*r]};
  // Wett-Codes: Typ*100 + Zahl. 0 Plein · 1 Cheval waagrecht (n,n+1) · 2 Cheval senkrecht (n,n+3) · 3 Carré (n,n+1,n+3,n+4) · 4 Transversale (Reihe ab n)
  // 5 Sixain (2 Reihen ab n) · 6 Cheval mit der 0 (0,n) · 7 Trio (0,n,n+1) · 8 die ersten vier (0,1,2,3) · 9 Außenfeld (37–48)
  const X0=112,Y0=300,CWp=96,CHp=48;
  const members=code=>{const t=Math.floor(code/100),n=code%100;return t===0?[n]:t===1?[n,n+1]:t===2?[n,n+3]:t===3?[n,n+1,n+3,n+4]:t===4?[n,n+1,n+2]:t===5?[n,n+1,n+2,n+3,n+4,n+5]:t===6?[0,n]:t===7?[0,n,n+1]:t===8?[0,1,2,3]:null};
  const OUTP=(()=>{const o={};for(let d=0;d<3;d++)o[37+d]=[X0-37,Y0+d*192+96];for(let j=0;j<6;j++)o[40+j]=[452,Y0+j*96+48];for(let c=0;c<3;c++)o[46+c]=[X0+c*96+48,Y0+576+24];return o})();
  const posC=code=>{const t=Math.floor(code/100),n=code%100;if(t===9)return OUTP[n];if(t===0&&n===0)return[X0+144,Y0-31];const c=(n-1)%3,r=Math.floor((n-1)/3);
   return t===0?[X0+c*CWp+48,Y0+r*CHp+24]:t===1?[X0+(c+1)*CWp,Y0+r*CHp+24]:t===2?[X0+c*CWp+48,Y0+(r+1)*CHp]:t===3?[X0+(c+1)*CWp,Y0+(r+1)*CHp]:t===4?[X0,Y0+r*CHp+24]:t===5?[X0,Y0+(r+1)*CHp]:t===6?[X0+(n-1)*CWp+48,Y0]:t===7?[X0+n*CWp,Y0]:[X0,Y0]};
  /* Tableau-Koordinate -> Wette; Klick auf eine Linie = mehrere Zahlen */
  const hitC=(px,py)=>{if(px>=X0&&px<=X0+288&&py>=Y0-60&&py<Y0-6)return 0;
   if(px>=X0-16&&px<=X0+288&&py>=Y0-6&&py<=Y0+576){const fx=(px-X0)/CWp,fy=(py-Y0)/CHp,c=Math.min(2,Math.max(0,Math.floor(fx))),r=Math.min(11,Math.max(0,Math.floor(fy))),dx=fx-c,dy=fy-r;
    const bc=fx<.2?0:dx<.2?c:dx>.8?c+1:null,br=fy<.28?0:dy<.28?r:dy>.72?r+1:null;
    if(br===0){if(bc===0)return 800;if(bc===1||bc===2)return 700+bc;if(bc==null)return 600+c+1}
    const rr=br==null||br===0||br===12?null:br;
    if(bc===0)return rr!=null?500+3*(rr-1)+1:400+3*r+1;
    if(bc===1||bc===2)return rr!=null?300+3*(rr-1)+bc:100+3*r+bc;
    if(rr!=null)return 200+3*(rr-1)+c+1;return 3*r+c+1}
   if(px>=X0-70&&px<X0-4&&py>=Y0&&py<Y0+576)return 937+Math.floor((py-Y0)/192);
   if(px>=404&&px<=500&&py>=Y0&&py<Y0+576)return 940+Math.floor((py-Y0)/96);
   if(py>=Y0+576&&py<=Y0+624&&px>=X0&&px<=X0+288)return 946+Math.min(2,Math.floor((px-X0)/96));return-1};
  const spotW=code=>{const[px,py]=posC(code),u=px/512,v=1-py/1024;return[RLT.x-(u-.5)*1.18,FY+.887,RLT.z-.3+(v-.5)*1.9]};
  const winsO=(sp,r)=>{if(r===0)return 0;if(sp<=39)return Math.floor((r-1)/12)===sp-37?3:0;if(sp>=46)return(r-1)%3===sp-46?3:0;const red=REDS.includes(r);return[r<=18,r%2===0,red,!red,r%2===1,r>=19][sp-40]?2:0};
  const wins=(code,r)=>{const m=members(code);if(!m)return winsO(code%100,r);return m.includes(r)?(code===800?7:36/m.length):0};
  const rLock=()=>{const{n,u}=rState();if(!RL.seat||u>=TB||RL.locked)return;RL.locked=true;RL.lockN=n;RL.hover=-1;RL.msg="";
   if(!TOUCH)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}};
  const rTotal=()=>[...RL.bets.values()].reduce((a,b)=>a+b,0);
  const rPlace=sp=>{const{u}=rState();if(!RL.seat||u>=TB||sp<0||RL.locked)return;const c=RL.chip;if(rTotal()+c>100){RL.msg="max 100 $ per spin";return}if(bal<c){RL.msg="not enough balance";return}setBal(bal-c);RL.bets.set(sp,(RL.bets.get(sp)||0)+c);RL.msg=""};
  /* PC: direkt auf das Tableau klicken (Strahl von der Kamera auf den Tisch) */
  const rayHit=e=>{if(!CAMV||!RL.seat)return-1;const r=cv.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width*2-1,ny=1-(e.clientY-r.top)/r.height*2,E=CAMV.e,T=CAMV.T;
   let f=[T[0]-E[0],T[1]-E[1],T[2]-E[2]];const fl=Math.hypot(...f);f=f.map(v=>v/fl);let rt=[-f[2],0,f[0]];const rl=Math.hypot(...rt)||1;rt=rt.map(v=>v/rl);
   const up=[rt[1]*f[2]-rt[2]*f[1],rt[2]*f[0]-rt[0]*f[2],rt[0]*f[1]-rt[1]*f[0]],th=Math.tan(.475),asp=r.width/r.height,d=[0,1,2].map(i=>f[i]+rt[i]*nx*th*asp+up[i]*ny*th);
   if(d[1]>=-1e-4)return-1;const k=(FY+.887-E[1])/d[1],wx=E[0]+d[0]*k,wz=E[2]+d[2]*k,u=.5-(wx-RLT.x)/1.18,v=.5+(wz-(RLT.z-.3))/1.9;if(u<0||u>1||v<0||v>1)return-1;return hitC(u*512,(1-v)*1024)};
  {let md=null;cv.addEventListener("mousedown",e=>{md=[e.clientX,e.clientY]});
   cv.addEventListener("mouseup",e=>{if(!md||TOUCH||RL.locked){md=null;return}const mv=Math.hypot(e.clientX-md[0],e.clientY-md[1]);md=null;if(mv<6&&RL.seat)rPlace(rayHit(e))});
   cv.addEventListener("mousemove",e=>{RL.hover=TOUCH||!RL.seat||RL.locked||e.buttons||document.pointerLockElement?-1:rayHit(e)})}
  const rClear=()=>{const{u}=rState();if(u>=TB||RL.locked)return;setBal(bal+rTotal());RL.bets.clear()};
  // ====================== BAR ======================
  const DRINKS={1:["beer",100],2:["wine",250],3:["shot",50]},DL=4.6;
  const DK={type:0,t0:0};
  const buy=k=>{if(DK.type||!barSeat())return;const[,p]=DRINKS[k];if(bal<p){toast("not enough balance",2500);return}setBal(bal-p);DK.type=k;DK.t0=now()};
  const barSeat=()=>{const s=CUR();return s&&s.tid==="bar"?s:null};
  /* Ablauf: erscheint (0–.5) · zum Mund (.5–1.3) · trinken (1.3–3.1) · abstellen (3.1–3.9) · verschwindet (3.9–4.6) */
  const drinkArm=t=>t<.5||t>3.9?0:t<1.3?ease((t-.5)/.8):t<3.1?1:1-ease((t-3.1)/.8);
  const glassAt=(seat,t,hand,type,out,me)=>{if(t<0||t>DL)return;const cx=BART.x,cz=BART.z,ang=Math.atan2(seat.z-cz,seat.x-cx),cp=[cx+Math.cos(ang)*5.55,FY+1.08,cz+Math.sin(ang)*5.55],a=drinkArm(t),
    sc=t<.5?ease(t/.5):t>3.9?1-ease((t-3.9)/.7):1,lev=t<1.3?1:t<3.1?1-(t-1.3)/1.8:0,tilt=t>1.3&&t<3.1?.35+.55*Math.sin(Math.PI*(t-1.3)/1.8):0;
   const f2=[Math.sin(seat.yaw),Math.cos(seat.yaw)],hp=me?[seat.x+f2[0]*.6-f2[1]*.06,FY+seat.h+.86,seat.z+f2[1]*.6+f2[0]*.06]:hand?[hand[0],hand[1]-.05,hand[2]]:cp,p=[cp[0]+(hp[0]-cp[0])*a,cp[1]+(hp[1]-cp[1])*a,cp[2]+(hp[2]-cp[2])*a];
   const W=C(M.t(...p),M.ry(seat.yaw),M.rx(-tilt),M.s(sc,sc,sc)),G1={g:G.cyl,c:[.85,.9,.95],tr:1,a:.32};
   if(type===1){out.push([G1,C(W,M.t(0,.075,0),M.s(.085,.15,.085))]);if(lev>.02){out.push([{g:G.cyl,c:[.86,.55,.12]},C(W,M.t(0,.006+.055*lev,0),M.s(.077,.11*lev,.077))]);out.push([{g:G.cyl,c:[.97,.95,.88]},C(W,M.t(0,.006+.11*lev+.01,0),M.s(.078,.02,.078))])}}
   else if(type===2){out.push([G1,C(W,M.t(0,.003,0),M.s(.07,.006,.07))]);out.push([G1,C(W,M.t(0,.05,0),M.s(.012,.09,.012))]);out.push([G1,C(W,M.t(0,.13,0),M.s(.085,.1,.085))]);
    if(lev>.02)out.push([{g:G.sph,c:[.45,.04,.08]},C(W,M.t(0,.112,0),M.s(.07,.055*lev+.005,.07))])}
   else{out.push([G1,C(W,M.t(0,.025,0),M.s(.046,.05,.046))]);if(lev>.02)out.push([{g:G.cyl,c:[.78,.45,.1]},C(W,M.t(0,.004+.017*lev,0),M.s(.04,.034*lev,.04))])}};
  // ====================== Sitz & Oberfläche ======================
  const CUR=()=>ST.i>=0?SEATS[ST.i]:null;
  const exitB=()=>btn("Exit (E)",()=>{if(ST.i>=0)api.stand()});/* nur am Computer; am Handy gibt es den Stand-Knopf */
  /* Homepage o.ä. offen: Casino-Menüs komplett ausblenden */
  const modalWatch=()=>{document.body.classList.toggle("casModal",!!modal);requestAnimationFrame(modalWatch)};requestAnimationFrame(modalWatch);
  /* Blackjack am Computer: 1 Hit · 2 Stand · 3 Double · 4 Split (wie die Knöpfe, nur wenn sie aktiv sind) */
  addEventListener("keydown",e=>{if(TOUCH||modal||mode!=="bj"||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const b={"1":UI.hit,"2":UI.stand,"3":UI.dbl,"4":UI.split}[e.key];if(b&&!b.disabled&&!b.closest("[hidden]")){e.preventDefault();b.click()}});
  const build=m=>{ui.innerHTML="";mode=m;sig="";if(!m){ui.hidden=true;return}ui.hidden=false;UI.st=el("div","st");ui.append(UI.st);
   if(m==="bar"){const r=el("div","row");[[1,"🍺 Beer · 100 $"],[2,"🍷 Wine · 250 $"],[3,"🥃 Shot · 50 $"]].forEach(([k,t])=>{const b=btn(t,()=>buy(k));b.dataset.k=k;r.append(b)});ui.append(r);UI.row=r;if(!TOUCH)r.append(exitB())}
   if(m==="bj"){UI.chips=el("div","row");CHIPS.forEach(([v,c])=>{const b=btn(String(v),()=>{if(BJ.phase==="bet"){BJ.bet=Math.min(100,(BJ.bet||0)+v)}},"ghost chip");b.style.background=c;UI.chips.append(b)});
    UI.chips.append(btn("Clear",()=>{if(BJ.phase==="bet")BJ.bet=0}));UI.deal=btn("✓",deal,"ghost chip");UI.deal.style.background="#1f8a3a";UI.deal.style.borderStyle="solid";UI.deal.style.fontSize="22px";UI.deal.title="deal";UI.chips.append(UI.deal);
    UI.act=el("div","row");const K=t=>TOUCH?"":" ("+t+")";UI.hit=btn("Hit"+K(1),hit);UI.stand=btn("Stand"+K(2),stand);UI.dbl=btn("Double"+K(3),dbl);UI.split=btn("Split"+K(4),split);UI.act.append(UI.hit,UI.stand,UI.dbl,UI.split);if(!TOUCH){UI.act.append(exitB());UI.chips.append(exitB())}ui.append(UI.act,UI.chips)}
   if(m==="rl"){const B=el("div","rlB");UI.board=B;UI.cells=[];const cell=(sp,txt,col,cs,rs,bg)=>{const d=el("div","",txt);d.style.gridColumn=col+(cs?" / span "+cs:"");if(rs)d.style.gridRow=rs;if(bg)d.style.background=bg;if(sp===0||sp>36)d.onclick=e=>{e.stopPropagation();rPlace(sp===0?0:900+sp)};UI.cells[sp]=d;B.append(d)};
    B.onclick=e=>{const a=UI.cells[3].getBoundingClientRect(),b=UI.cells[34].getBoundingClientRect();if(e.clientX<a.left-8||e.clientX>b.right||e.clientY<a.top||e.clientY>b.bottom+8)return;e.stopPropagation();
     const fx=(e.clientX-a.left)/(b.right-a.left)*12,fy=(e.clientY-a.top)/(b.bottom-a.top)*3;rPlace(hitC(X0+(3-fy)*CWp,Y0+fx*CHp))};
    cell(0,"0",1,1,"1 / span 3","#1c7a3e");for(let j=0;j<12;j++)for(let r=0;r<3;r++){const n=3*j+3-r;cell(n,String(n),j+2,1,String(r+1),REDS.includes(n)?"#b3161c":"#111")}
    for(let r=0;r<3;r++)cell(48-r,"2:1",14,1,String(r+1));["1st 12","2nd 12","3rd 12"].forEach((t,d)=>cell(37+d,t,2+d*4,4,"4"));["1-18","EVEN","RED","BLACK","ODD","19-36"].forEach((t,j)=>cell(40+j,t,2+j*2,2,"5",j===2?"#b3161c":j===3?"#111":""));
    UI.chips=el("div","row");CHIPS.forEach(([v,c])=>{const b=btn(String(v),()=>{RL.chip=v},"ghost chip");b.style.background=c;b.dataset.v=v;UI.chips.append(b)});UI.chips.append(btn("Clear",rClear));UI.lock=btn("✓",rLock,"ghost chip");UI.lock.style.background="#1f8a3a";UI.lock.style.borderStyle="solid";UI.lock.style.fontSize="22px";UI.lock.title="lock in your bet";UI.chips.append(UI.lock);if(!TOUCH)UI.chips.append(exitB());B.hidden=!TOUCH;ui.append(B,UI.chips)}};
  const refresh=()=>{const s=CUR(),m=s?(s.tid==="bar"?"bar":s.tid==="blackjack"?"bj":s.tid==="roulette"?"rl":""):"";if(m!==mode)build(m);if(!m)return;
   if(m==="bar"){const busy=!!DK.type;UI.st.textContent=busy?["","enjoy your beer","enjoy your wine","cheers!"][DK.type]:"what can I get you?";for(const b of UI.row.children){if(!b.dataset.k)continue;const p=DRINKS[b.dataset.k][1];b.disabled=busy||bal<p}}
   if(m==="bj"){const P=BJ.phase,betting=P==="bet",play=P==="player";UI.chips.hidden=!betting;UI.act.hidden=betting;UI.deal.disabled=BJ.bet<5||bal<Math.min(BJ.bet,100);UI.deal.style.background=UI.deal.disabled?"#8a8a8a":"#1f8a3a";
    UI.hit.disabled=UI.stand.disabled=!play;UI.dbl.disabled=!canDouble();UI.split.disabled=!canSplit();
    const dv=BJ.dealer.length?(BJ.holeUp?cval(BJ.dealer):cval(BJ.dealer.slice(0,1))):0;
    UI.st.textContent=betting?(BJ.msg==="not enough balance"?BJ.msg:"bet "+Math.min(BJ.bet,100)+"/100$"):P==="done"?BJ.msg:"you: "+BJ.hands.map((h,i)=>(BJ.hands.length>1&&i===BJ.cur&&P==="player"?"▸":"")+cval(h)).join(" / ")+(dv?" · dealer: "+dv:"");UI.st.classList.toggle("big",!betting&&P!=="done")}
   if(m==="rl"){const{n,u}=rState(),tot=rTotal(),r=rnd(n);UI.st.textContent=u<TB?(RL.msg||Math.ceil(TB-u)+"s · bet "+tot+"/100$"):u<TL?"no more bets":r+" "+(r===0?"GREEN":REDS.includes(r)?"RED":"BLACK")+(RL.msg?" · "+RL.msg:"");
    for(const b of UI.chips.children)if(b.dataset.v)b.classList.toggle("on",+b.dataset.v===RL.chip);
    if(RL.locked&&u<TB)UI.st.textContent="bet locked · "+tot+" $ · spin in "+Math.ceil(TB-u)+" s";
    UI.lock.disabled=RL.locked||u>=TB||tot<=0;UI.lock.style.background=UI.lock.disabled?"#8a8a8a":"#1f8a3a";for(const b of UI.chips.children)if(b!==UI.lock&&b.textContent!=="Exit (E)")b.disabled=RL.locked||u>=TB;UI.board.hidden=!TOUCH||RL.locked;
    if(TOUCH){const B=UI.board,br=B.getBoundingClientRect(),k=[...RL.bets].join()+"|"+Math.round(br.width)+"x"+Math.round(br.height);if(k!==UI.mkSig){UI.mkSig=k;B.querySelectorAll(".mk").forEach(e=>e.remove());
     const a=UI.cells[3].getBoundingClientRect(),b=UI.cells[34].getBoundingClientRect();for(const[code,amt]of RL.bets){let x,y;const t=Math.floor(code/100);
      if(t===9||code===0){const c=UI.cells[code===0?0:code%100].getBoundingClientRect();x=c.left+c.width/2;y=c.top+c.height/2}
      else{const[px,py]=posC(code);x=a.left+(py-Y0)/CHp/12*(b.right-a.left);y=a.top+(3-(px-X0)/CWp)/3*(b.bottom-a.top)}
      const d=el("div","mk",String(amt));d.style.left=(x-br.left)+"px";d.style.top=(y-br.top)+"px";B.append(d)}}}}};
  // ====================== Personal (Dresscode) ======================
  const SUIT=[hex("#1d2029"),hex("#16181e"),hex("#0a0a0b")],SHIRT=[.93,.93,.9],TIE=hex("#5a1020");
  /* rr/lr: rechter/linker Arm einzeln; ph: Phase für kleine Eigenbewegungen (Gewicht verlagern, umschauen, atmen) */
  const staff=(D,x,z,yaw,t,rr,lean,lr,ph)=>{ph=ph||0;const sway=Math.sin(t*.37+ph)*.09+Math.sin(t*.13+ph*2)*.06,shift=Math.sin(t*.55+ph)*.025;
   const fg=figure(D,C(M.t(x+Math.cos(yaw)*shift,FY,z-Math.sin(yaw)*shift),M.ry(yaw+sway),M.t(0,1,0),M.rx((lean||0)+Math.sin(t*.8+ph)*.015),M.rz(Math.sin(t*.55+ph)*.025),M.t(0,-1,0)),[1.1,1.1,1.1],0,0,t,{rc:0,rr,lr:lr==null?rr:lr,suit:SUIT});
   D.push({g:G.box,m:C(fg.ch,M.t(0,.46,.122),M.rx(-.1),M.s(.15,.24,.03)),c:SHIRT});D.push({g:G.box,m:C(fg.ch,M.t(0,.44,.14),M.rx(-.1),M.s(.036,.21,.012)),c:TIE});
   for(const s of[-1,1])D.push({g:G.box,m:C(fg.ch,M.t(s*.045,.6,.09),M.rz(s*.5),M.s(.07,.05,.06)),c:SHIRT});return fg};
  const pulse=(t0,len)=>{const k=(now()-t0)/len;return k<0||k>1?0:Math.sin(k*Math.PI)};
  let peerBJ=null,peerCards=0,peerPulse=-9,dealerL=null,dealerR=null;
  const hpos=f=>[f[12]-.36*f[4],f[13]-.36*f[5],f[14]-.36*f[6]];
  const npc=(D,t)=>{
   /* Blackjack-Dealer: Kartenstapel immer in der rechten Hand, teilt mit der linken aus */
   const dp=Math.max(pulse(BJ.pulse,.55),pulse(peerPulse,.55)),fd=staff(D,BJT.x,BJT.z+.55,Math.PI,t,.62+Math.sin(t*1.3)*.03,.06,.18+.82*dp,0);dealerR=hpos(fd.fas[0]);dealerL=hpos(fd.fas[1]);
   /* Croupier dreht den Kessel nur mit der rechten Hand */
   const{u}=rState(),sp=Math.max(u>TB-1.2&&u<TB+.6?Math.sin((u-TB+1.2)/1.8*Math.PI):0,u>TL+.4&&u<TL+1.6?Math.sin((u-TL-.4)/1.2*Math.PI)*.6:0);staff(D,RLT.x,RW.z+.95,Math.PI,t,.12+.88*sp,.05,.1+Math.sin(t*.9)*.03,1.7);
   /* Barkeeper lehnt am Tresen und wischt ab und zu mit rechts */
   const wipe=Math.max(0,Math.sin(t*.21+1))**4;staff(D,BART.x-4.65,BART.z,-Math.PI/2,t,.55+wipe*.18*Math.sin(t*5),.16,.55,3.1);
   /* Empfang schaut auf den Monitor und tippt */
   const typ=Math.max(0,Math.sin(t*.3+2))**3;staff(D,X(15.25),Z(7.4)+DZ,Math.PI,t,.32+typ*.05*Math.sin(t*13),.18,.32+typ*.05*Math.sin(t*11+1),4.4);shopNpc(D,t);jobDraw(D)};
  // ====================== Zeichnen (Karten, Chips, Gläser, Kugel) ======================
  let meHand=null,peerGlass=[];
  const dyn=t=>{const out=[],T=now();
   // Blackjack: eigene Karten (mit Austeil-Animation)
   const nh=BJ.hands.length;for(const v of BJ.vis){const s=BJ.seat;if(!s&&v.who!=="d")continue;const to=v.who==="d"?dealerPos(v.i):handPos(s,v.who,v.i,nh),k=ease((T-v.t0)/.38),
     p=[v.from[0]+(to[0]-v.from[0])*k,to[1]+Math.sin(k*Math.PI)*.12,v.from[2]+(to[2]-v.from[2])*k],th=v.who==="d"?Math.PI:Math.atan2(Math.cos(s.a),Math.sin(s.a)),fk=Math.min(1,(T-v.fl)/.35),
     face=v.down||(v.fl>0&&fk<.5)?52:v.c;out.push([{g:cardG[face],c:[1,1,1],tex:cardT},cardM(p,th,v.fl>0&&fk<1?fk*Math.PI:0)])}
   if(BJ.seat&&BJ.phase!=="idle"){const d=seatDir(BJ.seat);BJ.bets.forEach((b,i)=>{const t2=[-d[1],d[0]],o=nh>1?(i?.12:-.12):0;chipStack(out,BJT.x+d[0]*1.15+t2[0]*o,FY+.86,BJT.z+d[1]*1.15+t2[1]*o,b)})}
   if(BJ.seat)fronts(out,BJT.x+seatDir(BJ.seat)[0]*1.33,FY+.92,BJT.z+seatDir(BJ.seat)[1]*1.33,BJ.seat.a+Math.PI);
   if(dealerR)for(let k=0;k<5;k++)out.push([{g:cardG[52],c:[1,1,1],tex:cardT},C(M.t(dealerR[0],dealerR[1]-.02+k*.004,dealerR[2]-.04),M.ry(Math.PI),M.rx(-Math.PI/2),M.s(.8,.8,1))]);
   if(!BJ.seat&&peerBJ)peerBJ.forEach((c,i)=>out.push([{g:cardG[c>51?52:c],c:[1,1,1],tex:cardT},cardM(dealerPos(i),Math.PI,0)]));
   // Roulette: eigene Einsätze auf dem Tableau + Chips vor dem Platz
   for(const[sp,a]of RL.bets){const p=spotW(sp);chipStack(out,p[0],p[1],p[2],a)}
   if(RL.hover>=0&&RL.seat&&rState().u<TB){const p=spotW(RL.hover);out.push([{g:G.cyl,c:chipCol[RL.chip],tr:1,a:.55},C(M.t(p[0],p[1]+.012,p[2]),M.s(.05,.01,.05))])}
   if(RL.seat){const s=RL.seat,dx=s.look[0]-s.x,dz=s.look[2]-s.z,l=Math.hypot(dx,dz);fronts(out,s.x+dx/l*.52,FY+.88,s.z+dz/l*.52,Math.atan2(dz,dx))}
   // Bar: eigenes Getränk
   if(DK.type){const s=barSeat(),tt=T-DK.t0;if(!s||tt>DL)DK.type=0;else glassAt(s,tt,meHand,DK.type,out,1)}
   for(const g of peerGlass)glassAt(g.s,g.t,g.hand,g.type,out);
   for(const q of peerItems)out.push(q);
   out.push([{g:G.sph,c:[.96,.95,.92]},C(M.t(...ballPos()),M.s(.03,.03,.03))]);
   peerGlass=[];peerItems=[];peerBJ=null;return out};
  let peerItems=[];
  // ====================== Mehrspieler ======================
  const mpFields=()=>{const s=CUR(),si=s?SEATS.indexOf(s):-1,dt=DK.type?Math.min(46,Math.round((now()-DK.t0)*10)):0,rb=[...RL.bets].slice(0,4).map(([sp,a])=>sp*1000+a);while(rb.length<4)rb.push(0);
   const bjp=!BJ.seat?0:BJ.phase==="bet"?1:BJ.phase==="done"?3:2,dvis=BJ.dealer.map((c,i)=>i===1&&!BJ.holeUp?52:c);
   return[si,DK.type?DK.type*100+dt:0,bjp,bjp>1?BJ.bets.reduce((a,b)=>a+b,0):0,bjp>1?pack(BJ.hands[0]||[]):0,bjp>1?pack(BJ.hands[1]||[]):0,bjp>1?pack(dvis):0,...rb,wearCode()]};
  const peerPose=b=>{const si=b[11];if(!(si>=0)||!SEATS[si])return null;const code=b[12]|0,type=Math.floor(code/100),tt=(code%100)/10;return{st:1,drop:.9-SEATS[si].h,dr:type&&SEATS[si].tid==="bar"?drinkArm(tt):0}};
  const peer=(b,fg,tb)=>{const si=b[11];if(!(si>=0)||!SEATS[si])return;const s=SEATS[si],code=b[12]|0,type=Math.floor(code/100),tt=(code%100)/10+(performance.now()-tb)/1000;
   if(type&&s.tid==="bar"&&tt<=DL){const f=fg.fas[0],hand=[f[12]-.36*f[4],f[13]-.36*f[5],f[14]-.36*f[6]];peerGlass.push({s,t:tt,hand,type})}
   if(s.tid==="blackjack"){fronts(peerItems,BJT.x+seatDir(s)[0]*1.33,FY+.92,BJT.z+seatDir(s)[1]*1.33,s.a+Math.PI);if(b[13]>1){const hs=[unpack(b[15]),unpack(b[16])].filter(h=>h.length),d=seatDir(s);
     hs.forEach((h,hi)=>h.forEach((c,i)=>peerItems.push([{g:cardG[c>51?52:c],c:[1,1,1],tex:cardT},cardM(handPos(s,hi,i,hs.length),Math.atan2(Math.cos(s.a),Math.sin(s.a)),0)])));
     chipStack(peerItems,BJT.x+d[0]*1.15,FY+.86,BJT.z+d[1]*1.15,b[14]|0);const dc=unpack(b[17]);peerBJ=dc;if(dc.length>peerCards)peerPulse=performance.now()/1000;peerCards=dc.length}}
   if(s.tid==="roulette"){const dx=s.look[0]-s.x,dz=s.look[2]-s.z,l=Math.hypot(dx,dz);fronts(peerItems,s.x+dx/l*.52,FY+.88,s.z+dz/l*.52,Math.atan2(dz,dx));
    for(let k=0;k<4;k++){const c=b[18+k]|0;if(c>0){const sp=Math.floor(c/1000),a=c%1000;if(posC(sp)){const p=spotW(sp);chipStack(peerItems,p[0]+.012,p[1],p[2]+.012,a)}}}}};
  // ====================== Ablauf ======================
  const step=dt=>{shopStep();jobStep();const T=now();while(BJ.q.length&&BJ.q[0].at<=T)BJ.q.shift().fn();
   const{n,u}=rState();if(RL.locked&&RL.lockN!==n&&u<TB){RL.locked=false;if(RL.seat&&document.pointerLockElement)try{document.exitPointerLock()}catch(e){}}
   if(RL.round!==n){if(RL.round>=0&&RL.paid!==RL.round&&RL.bets.size){/* verpasste Auszahlung (Tab im Hintergrund) */const r=rnd(RL.round);let w=0;for(const[sp,a]of RL.bets)w+=a*wins(sp,r);setBal(bal+w)}RL.bets.clear();RL.msg="";RL.round=n}
   if(u>=TL&&RL.paid!==n){RL.paid=n;const r=rnd(n);if(RL.bets.size){let w=0;for(const[sp,a]of RL.bets)w+=a*wins(sp,r);setBal(bal+w);const net=w-rTotal();RL.msg=w?"you win "+w+" $":"no win"}else RL.msg=""}
   {const show=u>=TL&&u<RLEN-.4&&(RL.seat||!CUR()&&Math.hypot(P.x-RLT.x,P.z-RLT.z)<4.5&&P.y<FY+1)/* Zuschauer nur im Stehen, nicht von anderen Tischen aus */&&!modal;if(show){const r=rnd(n),col=r===0?"green":REDS.includes(r)?"red":"black";
    if(res.hidden||res.dataset.n!==String(n)){res.dataset.n=n;res.firstChild.textContent=r;res.firstChild.style.background=col==="red"?"#b3161c":col==="green"?"#1c7a3e":"#111";res.lastChild.textContent="number "+r+" "+col+" wins"+(RL.msg&&RL.seat?" · "+RL.msg:"");res.hidden=false}}else res.hidden=true}
   refresh()};
  const onSit=s=>{try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}
   if(s.tid==="blackjack"){BJ.seat=s;BJ.phase="bet";BJ.vis=[];BJ.hands=[];BJ.dealer=[];BJ.q=[];BJ.msg="";if(!BJ.bet)BJ.bet=10;}/* kein Auto-Deal: der Spieler setzt und bestätigt mit ✓ */
   if(s.tid==="roulette")RL.seat=s};
  /* Aufstehen während einer laufenden Runde: Einsatz verfällt */
  const note=document.createElement("div");note.className="leaveTxt";note.hidden=true;document.body.append(note);let noteT=0;
  const left=()=>{note.textContent="you left the table early, the dealer takes the bet";note.hidden=false;clearTimeout(noteT);noteT=setTimeout(()=>note.hidden=true,3500)};
  const onStand=s=>{if(BJ.seat===s){jobBJLeft();if(BJ.phase!=="bet"&&BJ.phase!=="idle"&&BJ.phase!=="done")left();BJ.seat=null;BJ.phase="idle";BJ.vis=[];BJ.q=[];BJ.hands=[];BJ.dealer=[]}
   if(RL.seat===s){if(RL.bets.size&&RL.paid!==rState().n){RL.bets.clear();left()}RL.seat=null;RL.locked=false}DK.type=0;build("")};
  const rBoard=()=>!!RL.seat&&!RL.locked&&rState().u<TB;

  // ====================== Laden: kaufen & sofort anziehen ======================
  /* Figur-Farben je Ware (heller als die Modelle, weil die Spielfigur anders beleuchtet wird) */
  const WR={own:new Set(),wear:[-1,-1,-1]};try{const j=JSON.parse(localStorage.getItem("flomado_wardrobe")||"{}");(j.own||[]).forEach(i=>WR.own.add(i));if(Array.isArray(j.wear)&&j.wear.length===3)WR.wear=j.wear}catch(e){}
  const wrSave=()=>{try{localStorage.setItem("flomado_wardrobe",JSON.stringify({own:[...WR.own],wear:WR.wear}))}catch(e){}};
  const SBAR=el("div","casUI shopBar");SBAR.style.display="none";const srow=el("div","row"),sst=el("div","st"),sbtn=btn("buy",()=>shopAct());sbtn.classList.add("buyB");srow.append(sst,sbtn);SBAR.append(srow);document.body.append(SBAR);
  let shopCand=-1;
  const shopAct=()=>{const i=shopCand;if(i<0)return false;const w=ITEMS[i];
   if(!WR.own.has(i)){if(bal<w.p){toast("not enough balance",2500);return true}setBal(bal-w.p);WR.own.add(i);WR.wear[w.slot]=i}
   else WR.wear[w.slot]=WR.wear[w.slot]===i?-1:i;wrSave();return true};
  const shopStep=()=>{shopCand=-1;const S=shopAt(P.x,P.z);if(S&&!CUR()&&!driving&&S.inside(P.x,P.z)&&P.y<1.2){let best=.95;S.WARE.forEach(w=>{const d=Math.hypot(P.x-w.x,P.z-w.z);if(d<best){best=d;shopCand=w.it}})}
   const show=shopCand>=0&&!modal;SBAR.style.display=show?"":"none";if(!show)return;const w=ITEMS[shopCand],own=WR.own.has(shopCand),worn=WR.wear[w.slot]===shopCand,K=TOUCH?"":" (E)";
   const t=w.type+" · "+w.cn+" · "+w.p+" $"+(own?" · owned":"");if(sst.textContent!==t)sst.textContent=t;const bt=(own?(worn?"take off":"wear"):"buy")+K;if(sbtn.textContent!==bt)sbtn.textContent=bt};
  const suitOf=(wear,ins)=>{if(wear.every(v=>v<0))return undefined;const k=ins?1.36:1,o=wear.map(i=>i>=0&&ITEMS[i]?ITEMS[i].wc.map(v=>v*k):null);o.push(wear[1]>=0);
   if(wear[2]>=0){const it=wear[2],sole=it===7?[1.05,1.05,1.02]:it===6?[.95,.95,.92]:[1.05,1.05,1.02],acc=it===6?[.6,.6,.6]:it===7?[1.05,1.05,1.02]:it===10?[.75,.55,.18]:[.6,.62,.66];o.push({up:o[2],sole:sole.map(v=>v*k),acc:acc.map(v=>v*k)})}return o};/* 4. Wert: Jeans → weiter über den Beinen */
  const LOGOG=(()=>{const P=[],N=[],U=[],Ix=[],S=14,hw=.115,hh=.03;for(let i=0;i<=S;i++){const s=i/S*2-1,x=s*hw,q=Math.sqrt(Math.max(0,1-(x/.2)**2)),z=.144*q+.004,nx=x/.04,nz=z/.0207,nl=Math.hypot(nx,nz);
    for(const j of[0,1]){P.push(x,(j?1:-1)*hh,z);N.push(nx/nl,0,nz/nl);U.push((s+1)/2,j)}}for(let i=0;i<S;i++){const a=i*2;Ix.push(a,a+2,a+1,a+1,a+2,a+3)}return mk(P,N,U,Ix)})();
  const logoOn=(D,fg,shirt,ins)=>{if(!(shirt>=0&&ITEMS[shirt]&&ITEMS[shirt].slot===0))return;const tk=api.tintAt(fg.ch[12],fg.ch[14],fg.ch[13]-1.2)||[1,1,1];D.push({g:LOGOG,m:C(fg.ch,M.t(0,.41,0)),c:shirt===1?[.05,.05,.06]:tk,tex:SHOP.LOGO,tr:1,...(ins?{in:1}:{})})};
  /* Mehrspieler: je Fach eine Ziffer (1…4 = Position in der Fachliste, 0 = nichts) */
  const SLOTL=[0,1,2].map(sl=>ITEMS.map((w,i)=>w.slot===sl?i:-1).filter(i=>i>=0));
  const wearCode=()=>WR.wear.reduce((a,v,sl)=>a*10+(v>=0?SLOTL[sl].indexOf(v)+1:0),0);
  const decode=c=>{c=Math.round(c||0);return[Math.floor(c/100)%10,Math.floor(c/10)%10,c%10].map((d,sl)=>d?(SLOTL[sl][d-1]??-1):-1)};
  /* Schaufensterpuppen + Verkäufer */
  const MANQ=SHOPS.flatMap(S=>S.MQX.map((x,i)=>[x,S.V.manq[i]]));
  const shopNpc=(D,t)=>{for(const[x,wr]of MANQ){const fg=figure(D,C(M.t(x,SHOP.SF+.15,37.97),M.ry(Math.PI)),[.95,.94,.92],0,0,0,{rc:.05,suit:suitOf(wr,false)});logoOn(D,fg,wr[0],false)}
   SHOPS.forEach((S,k)=>{const tt=t+k*7,sway=Math.sin(tt*.37)*.08+Math.sin(tt*.13)*.05,fg=figure(D,C(M.t(S.CLERK[0],S.SF,S.CLERK[1]+Math.sin(tt*.5)*.02),M.ry(Math.PI/2+sway),M.t(0,1,0),M.rx(Math.sin(tt*.8)*.015),M.t(0,-1,0)),[1.1,1.1,1.1],0,0,tt,{rc:.3+Math.max(0,Math.sin(tt*.3))**3*.05*Math.sin(tt*12),suit:suitOf(S.V.clerk,false)});logoOn(D,fg,S.V.clerk[0],false)})};

  // ====================== flomado. get rich: Jobs (Rückstellung jede volle Stunde) ======================
  const JOBS=[{k:"lights",name:"fix 10 lights",pay:1000,goal:10,lab:"lights fixed"},{k:"albums",name:"look at 6 albums in the museum",pay:1500,goal:6,lab:"albums looked"},{k:"bj",name:"play 10 rounds of blackjack in a row",pay:1000,goal:10,lab:"rounds played"}],BONUS=3000;
  const JS=SHOPS.find(S=>S.BOARD),jLeft=()=>JB.doneAt?Math.max(0,JB.doneAt+3600000-Date.now()):3600000;/* Uhr läuft erst, wenn alle 3 Jobs erledigt sind */
  const JB={doneAt:0,done:[0,0,0],bonus:0,act:-1,n:0,seen:[],dark:[]};
  try{const j=JSON.parse(localStorage.getItem("flomado_jobs")||"{}");{JB.doneAt=+j.doneAt||0;JB.done=j.done||JB.done;JB.bonus=j.bonus|0;if(j.act>=0&&j.k!=="lights"){JB.act=j.act;JB.n=j.n|0;JB.seen=j.seen||[]}}}catch(e){}
  const jSave=()=>{try{localStorage.setItem("flomado_jobs",JSON.stringify({doneAt:JB.doneAt,done:JB.done,bonus:JB.bonus,act:JB.act,k:JB.act>=0?JOBS[JB.act].k:"",n:JB.n,seen:JB.seen}))}catch(e){}};
  const mmss=ms=>{const s=Math.ceil(ms/1000);return String(Math.min(60,Math.floor(s/60))).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
  const lampOn=(L,on)=>{for(const i of L.li)LIGHTS0.scale&&LIGHTS0.scale(i,on?1:0)};
  /* --- Tafel + Uhr im Laden --- */
  const up=(c,t)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)};
  const SG7={a:[[0,0],[1,0]],b:[[1,0],[1,1]],c:[[1,1],[1,2]],d:[[0,2],[1,2]],e:[[0,1],[0,2]],f:[[0,0],[0,1]],g:[[0,1],[1,1]]},DG7=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgedc","abc","abcdefg","abcdfg"];
  const seg7=(x,x0,y0,w,h,d,th)=>{for(const k in SG7){const[[ax,ay],[bx,by]]=SG7[k],on=DG7[d].includes(k);x.strokeStyle=on?"#ff2d1a":"#2c0806";x.shadowColor="#ff2d1a";x.shadowBlur=on?14:0;x.lineWidth=th;x.lineCap="round";
   const X1=x0+ax*w,Y1=y0+ay*h/2,X2=x0+bx*w,Y2=y0+by*h/2,dx=Math.sign(X2-X1)*th*.9,dy=Math.sign(Y2-Y1)*th*.9;x.beginPath();x.moveTo(X1+dx,Y1+dy);x.lineTo(X2-dx,Y2-dy);x.stroke()}x.shadowBlur=0};
  const drawClock=(c,t)=>{const x=c.getContext("2d"),w=c.width,h=c.height;x.fillStyle="#0b0504";x.fillRect(0,0,w,h);x.strokeStyle="#3a3a3a";x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);
   x.fillStyle="#b3261a";x.font="600 20px Inter, sans-serif";x.textAlign="left";x.textBaseline="middle";x.font="700 30px Inter, sans-serif";x.fillText("RESET:",30,h/2);const str=mmss(jLeft());let px=232;
   for(const ch of str){if(ch===":"){x.fillStyle=(Date.now()/1000|0)%2?"#ff2d1a":"#5a1208";x.beginPath();x.arc(px+6,h/2-18,6,0,7);x.arc(px+6,h/2+18,6,0,7);x.fill();px+=26;continue}seg7(x,px,22,42,h-44,+ch,9);px+=66}if(t)up(c,t)};
  const jRow=i=>{const j=JOBS[i];return JB.done[i]?"done ✓":JB.act===i?j.lab+" "+JB.n+"/"+j.goal:j.lab+" 0/"+j.goal};
  const drawBoard=()=>{if(!JS||!JS.JT)return;const c=JS.JT.c,x=c.getContext("2d"),w=c.width,h=c.height;x.fillStyle="#1d2a24";x.fillRect(0,0,w,h);const r=R(7);for(let i=0;i<500;i++){x.fillStyle=`rgba(255,255,255,${r()*.04})`;x.fillRect(r()*w,r()*h,r()*40,r()*3)}
   const ch="rgba(245,245,235,.92)";x.fillStyle=ch;x.textBaseline="middle";x.font="700 70px Inter, Arial, sans-serif";x.textAlign="center";x.fillText("JOBS",w/2,62);x.fillRect(w/2-110,100,220,4);
   JOBS.forEach((j,i)=>{const y=168+i*92;x.font="500 40px Inter, Arial, sans-serif";x.textAlign="left";x.fillStyle=JB.done[i]?"rgba(245,245,235,.45)":ch;x.fillText("• "+j.name,52,y);
    x.textAlign="right";x.fillStyle="#f2c14e";x.fillText(j.pay+" $",w-52,y);x.font="400 26px Inter, Arial, sans-serif";x.textAlign="left";x.fillStyle=JB.done[i]?"#9fd49a":JB.act===i?"#f2c14e":"rgba(245,245,235,.55)";x.fillText(jRow(i),88,y+36)});
   x.fillStyle=JB.bonus?"#9fd49a":"#f2c14e";x.font="600 34px Inter, Arial, sans-serif";x.textAlign="center";x.fillText(JB.bonus?"all 3 jobs done · bonus paid ✓":"finish all 3 jobs: +"+BONUS+" $ bonus",w/2,h-62);
   x.fillStyle="rgba(245,245,235,.55)";x.font="400 24px Inter, Arial, sans-serif";x.fillText("step up to the board to take a job",w/2,h-22);up(c,JS.JT.t)};
  /* --- Großansicht der Tafel (wie Kofferraum/Besucherzähler) mit "confirm" je Job --- */
  const JV=el("div","jobV");JV.style.display="none";JV.innerHTML='<div class="jvBox"><button class="jvX">✕</button><h2>JOBS</h2><canvas class="jvClk" width="512" height="128"></canvas><div class="jvRows"></div><div class="jvBonus"></div></div>';document.body.append(JV);
  const jvRows=JV.querySelector(".jvRows"),jvBonus=JV.querySelector(".jvBonus"),jvClk=JV.querySelector(".jvClk");JV.querySelector(".jvX").onclick=()=>jvClose();JV.addEventListener("click",e=>{if(e.target===JV)jvClose()});
  const jvRowEls=JOBS.map((j,i)=>{const r=el("div","jvRow"),a=el("div","jvTxt"),b=btn("confirm",()=>jobTake(i));b.classList.add("jvBtn");a.innerHTML="<b></b><span></span><i></i>";r.append(a,b);jvRows.append(r);return{a,b}});
  const jvFill=()=>{JOBS.forEach((j,i)=>{const e=jvRowEls[i],[b,s,t]=e.a.children;b.textContent=j.name;s.textContent=j.pay+" $";t.textContent=jRow(i);const done=!!JB.done[i],act=JB.act===i;
    e.b.textContent=done?"done ✓":act?"active":"confirm";e.b.disabled=done||act;e.a.parentNode.classList.toggle("on",act);e.a.parentNode.classList.toggle("ok",done)});
   jvBonus.textContent=JB.bonus?"all 3 jobs done · "+BONUS+" $ bonus paid ✓":"finish all 3 jobs: +"+BONUS+" $ bonus";drawClock(jvClk)};
  const jvOpen=()=>{show("jobV");JV.style.display="";jvFill()};
  const jvClose=()=>{JV.style.display="none";if(modal==="jobV")show(null);if(!TOUCH)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}};
  /* --- Hinweis unten (Tafel ansehen / Laterne reparieren) + Zähler oben --- */
  const NB=el("div","casUI jobBar");NB.style.display="none";const nrow=el("div","row"),nst=el("div","st"),nbtn=btn("view",()=>{if(fixCand)jobFix();else if(nearBoard)jvOpen()});nbtn.classList.add("buyB");nrow.append(nst,nbtn);NB.append(nrow);document.body.append(NB);
  const JHUD=el("div","jobHud");JHUD.style.display="none";document.body.append(JHUD);
  const jobEnd=done=>{const i=JB.act,j=JOBS[i];if(j&&j.k==="lights")for(const L of JB.dark)lampOn(L,true);JB.dark=[];
   if(done&&j){JB.done[i]=1;setBal(bal+j.pay);toast("job done · +"+j.pay+" $",3500);if(!JB.bonus&&JB.done.every(Boolean)){JB.bonus=1;JB.doneAt=Date.now();setTimeout(()=>{setBal(bal+BONUS);toast("all 3 jobs done · bonus +"+BONUS+" $",4500)},1600)}}
   JB.act=-1;JB.n=0;JB.seen=[];jSave();drawBoard();if(JV.style.display==="")jvFill()};
  const jobTake=i=>{if(JB.done[i]||JB.act===i)return;if(JB.act>=0)jobEnd(false);JB.act=i;JB.n=0;JB.seen=[];
   if(JOBS[i].k==="lights"){const pool=(typeof STREETL!=="undefined"?STREETL:[]).filter(L=>Math.abs(L.x)<=81);for(let k=pool.length-1;k>0;k--){const r=Math.random()*(k+1)|0;[pool[k],pool[r]]=[pool[r],pool[k]]}JB.dark=pool.slice(0,10);JB.dark.forEach(L=>lampOn(L,false));toast("10 street lights went out – go fix them",3500)}
   else if(JOBS[i].k==="albums")toast("walk through the museum and look at the albums",3500);else toast("sit down at a blackjack table",3000);jSave();drawBoard();jvFill()};
  const jobProg=()=>{const j=JOBS[JB.act];if(!j)return;jSave();drawBoard();if(JB.n>=j.goal)jobEnd(true)};
  let fixCand=null,nearBoard=false,lastSec=-1;
  const jobFix=()=>{if(!fixCand)return false;lampOn(fixCand,true);JB.dark=JB.dark.filter(L=>L!==fixCand);fixCand=null;JB.n++;jobProg();return true};
  const jobKey=()=>{if(fixCand)return jobFix();if(nearBoard){jvOpen();return true}return false};
  const jobStep=()=>{if(JB.doneAt&&Date.now()>=JB.doneAt+3600000){JB.doneAt=0;JB.done=[0,0,0];JB.bonus=0;jSave();drawBoard();toast("new jobs on the board",3000)}
   const sec=Date.now()/1000|0;if(sec!==lastSec){lastSec=sec;if(JS&&JS.CT)drawClock(JS.CT.c,JS.CT.t);if(JV.style.display==="")drawClock(jvClk);if(lastSec>0&&!JS.JT.drawn){JS.JT.drawn=1;drawBoard()}}
   if(JV.style.display===""&&modal!=="jobV")JV.style.display="none";
   const inS=!!JS&&JS.shopIn(P.x,P.z)&&P.y<3;nearBoard=inS&&!CUR()&&!driving&&!modal&&JS.inside(P.x,P.z)&&P.y<1.2&&Math.abs(P.x-JS.BOARD.x)<2.4&&JS.BOARD.z-P.z<3.4;
   fixCand=null;if(JB.act>=0&&JOBS[JB.act].k==="lights"&&!driving&&!CUR()&&P.y<1.5){let best=1.7;for(const L of JB.dark){const d=Math.hypot(P.x-L.x,P.z-L.z);if(d<best){best=d;fixCand=L}}}
   const sb=(fixCand||nearBoard)&&!modal;NB.style.display=sb?"":"none";if(sb){const t=fixCand?"broken street light":"jobs board",bt=(fixCand?"fix light":"view")+(TOUCH?"":" (E)");if(nst.textContent!==t)nst.textContent=t;if(nbtn.textContent!==bt)nbtn.textContent=bt}
   const j=JOBS[JB.act],ht=[inS?"reset: "+mmss(jLeft()):"",j?j.lab+" "+JB.n+"/"+j.goal:""].filter(Boolean).join(" · ");JHUD.style.display=ht&&!modal?"":"none";if(JHUD.textContent!==ht)JHUD.textContent=ht};
  /* dunkle Abdeckung für kaputte Laternen (Glas + Lichtfleck am Boden) */
  const jobDraw=D=>{for(const L of JB.dark){D.push({g:G.lg,m:C(M.t(L.x,3.93,L.z),M.ry(L.rot),M.s(.515,.715,.515)),c:[.05,.05,.06]});D.push({g:G.quad,m:C(M.t(L.x,.07,L.z),M.rx(-Math.PI/2),M.s(8,8,1)),c:[.025,.03,.04],tex:blob,tr:1,unlit:1})}};
  const jobAlbum=i=>{if(JB.act<0||JOBS[JB.act].k!=="albums"||JB.seen.includes(i))return;JB.seen.push(i);JB.n=JB.seen.length;jobProg()};
  const jobBJRound=()=>{if(JB.act<0||JOBS[JB.act].k!=="bj")return;JB.n++;jobProg()};
  const jobBJLeft=()=>{if(JB.act<0||JOBS[JB.act].k!=="bj"||!JB.n)return;JB.n=0;jSave();drawBoard();toast("you left the table – rounds back to 0/10",3000)};

  return{step,dyn,npc,rotor,rBoard,mpFields,peerPose,peer,onSit,onStand,ui:()=>!!mode,shopKey:()=>shopAct()||jobKey(),albumSeen:i=>jobAlbum(i),jobDark:()=>JB.dark.map(L=>[L.x,L.z]),outfit:ins=>suitOf(WR.wear,ins),logoMe:(D,fg,ins)=>logoOn(D,fg,WR.wear[0],ins),peerOutfit:(b,ins)=>suitOf(decode(b[22]),ins),peerLogo:(D,fg,b,ins)=>logoOn(D,fg,decode(b[22])[0],ins),setHand:f=>{meHand=f?[f[12]-.36*f[4],f[13]-.36*f[5],f[14]-.36*f[6]]:null},drinkArmMe:()=>DK.type?drinkArm(now()-DK.t0):0,
   resetPeers:()=>{peerBJ=null}}})();
 api.game=GAME;api.ui=()=>GAME.ui();api.npc=(D,t)=>GAME.npc(D,t);
 CARBOX.push([XL-.5,XR+.5,33.3,49.1]);
 window.__cas=api;return api})(COL,CAM,LIGHTS,CARBOX);
