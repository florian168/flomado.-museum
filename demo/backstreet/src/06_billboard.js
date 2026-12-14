 // ======================= Plakatwand an Richards' Rückwand: Werbung für den Nine GT, von oben beleuchtet =======================
 {const b=mkB({name:"bill",virt:1,x0:-29.65,x1:-13.15,z0:57.5,z1:59.2,H:0,SF:0}),Z=57.5,X0=-27.4,X1=-15.4,Y0=2.5,Y1=7.0,EX={ext:1},STEEL="#2a2c30";
  const ad=cvF(2048,768,(x,w,h)=>{/* 80er-Sonnenuntergang, Gitter, roter Keil, Schrift */
   const g=x.createLinearGradient(0,0,0,h*.62);g.addColorStop(0,"#120a2e");g.addColorStop(.55,"#5a1a5e");g.addColorStop(1,"#ff6a3d");x.fillStyle=g;x.fillRect(0,0,w,h);
   const sx=w*.7,sy=h*.6;for(let i=0;i<14;i++){const y0=sy-260+i*20;x.fillStyle=i%2?"rgba(0,0,0,0)":"#ffb347";x.save();x.beginPath();x.arc(sx,sy,260,0,7);x.clip();if(!(i%2)||i<5){x.fillStyle=`hsl(${40-i*2},100%,${62-i*1.5}%)`;x.fillRect(sx-270,y0,540,i<5?20:20-i)}x.restore()}
   x.fillStyle="#0d0820";x.fillRect(0,h*.62,w,h*.38);x.strokeStyle="#ff3fa4";x.lineWidth=3;for(let i=-22;i<=22;i++){x.beginPath();x.moveTo(w/2+i*30,h*.62);x.lineTo(w/2+i*170,h);x.stroke()}for(let k=0;k<7;k++){const y=h*.62+Math.pow(k/6,1.8)*h*.38;x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
   /* Auto: flacher Keil von der Seite */const cx=1240,cy=618,S=1.35;x.save();x.translate(cx,cy);x.scale(S,S);x.fillStyle="rgba(0,0,0,.45)";x.beginPath();x.ellipse(0,40,330,22,0,0,7);x.fill();
   const body=new Path2D("M-330,10 L-330,-30 L-300,-48 L-120,-62 L-40,-110 L70,-118 L150,-80 L320,-46 L340,-20 L338,14 Z");const gb=x.createLinearGradient(0,-120,0,20);gb.addColorStop(0,"#ff5a4a");gb.addColorStop(.5,"#d01616");gb.addColorStop(1,"#6a0606");x.fillStyle=gb;x.fill(body);
   x.fillStyle="#141a2a";x.beginPath();x.moveTo(-100,-62);x.lineTo(-38,-102);x.lineTo(66,-110);x.lineTo(132,-78);x.closePath();x.fill();x.strokeStyle="#ffd7c8";x.lineWidth=3;x.beginPath();x.moveTo(-320,-30);x.lineTo(330,-40);x.stroke();
   x.fillStyle="#111";for(const wx of[-205,215]){x.beginPath();x.arc(wx,10,56,0,7);x.fill();x.fillStyle="#9aa0a8";x.beginPath();x.arc(wx,10,32,0,7);x.fill();x.fillStyle="#111"}x.fillStyle="#ffcf5a";x.fillRect(318,-30,20,10);x.fillStyle="#ff2020";x.fillRect(-332,-26,10,14);x.restore();
   /* Schrift */x.textBaseline="alphabetic";x.fillStyle="#fff";x.shadowColor="#ff3fa4";x.shadowBlur=24;x.font="italic 900 150px Inter, Arial";x.fillText("THE NINE GT",70,190);x.shadowBlur=0;
   x.fillStyle="#ffd36a";x.font="italic 700 58px Inter, Arial";x.fillText("170 km/h of pure speed",76,270);x.fillStyle="#e8e4ff";x.font="600 38px Inter, Arial";x.fillText("pop-up lamps · twin pipes · 0–100 faster than your excuses",78,330);
   x.fillStyle="#fff";x.font="800 50px Inter, Arial";x.fillText("only at RS MOTORS",70,690);x.font="500 32px Inter, Arial";x.fillStyle="#cfc8ff";x.fillText("back street · next to Side B Records",72,738)});
  /* Rahmen, Rückplatte, Stützen, Laufsteg */bx(b,X0-.18,X1+.18,Y0-.18,Y1+.18,Z+.02,Z+.2,STEEL,EX);o(b,G.quad,C(M.t((X0+X1)/2,(Y0+Y1)/2,Z+.205),M.s(X1-X0,Y1-Y0,1)),[1,1,1],{tex:ad,unlit:1,ext:1});
  for(const y of[Y0-.18,Y1+.18])bx(b,X0-.24,X1+.24,y-.05,y+.05,Z+.02,Z+.26,"#1d1f22",EX);for(const x of[X0-.21,X1+.21])bx(b,x-.05,x+.05,Y0-.23,Y1+.23,Z+.02,Z+.26,"#1d1f22",EX);
  bx(b,X0,X1,Y0-.42,Y0-.38,Z+.02,Z+.8,"#3a3d41",EX);for(let x=X0+.2;x<X1;x+=1.2)o(b,G.cyl,segM([x,Y0-.38,Z+.78],[x,Y0+.5,Z+.78],.015),"#3a3d41",EX);o(b,G.cyl,segM([X0,Y0+.5,Z+.78],[X1,Y0+.5,Z+.78],.02),"#3a3d41",EX);
  for(let x=X0+.6;x<X1;x+=2.4)o(b,G.cyl,segM([x,Y0-.4,Z+.78],[x,Y0-1.6,Z+.02],.03),"#3a3d41",EX);
  /* Strahler oben: Ausleger, Lampenkopf, Lichtkegel auf die Fläche */for(let i=0;i<4;i++){const x=X0+1.5+i*3,ax=[x,Y1+.25,Z+.05],hd=[x,Y1+.75,Z+1.35];o(b,G.cyl,segM(ax,hd,.035),STEEL,EX);o(b,G.cyl,segM([x,Y1+.25,Z+.05],[x,Y1+.25,Z+.9],.025),STEEL,EX);
   o(b,G.box,C(M.t(...hd),M.rx(-.9),M.s(.5,.16,.26)),"#1b1c1f",EX);o(b,G.box,C(M.t(hd[0],hd[1]-.07,hd[2]-.05),M.rx(-.9),M.s(.44,.02,.2)),[1,.96,.85],{unlit:1});LIGHTS.add([hd[0],hd[1]-.12,hd[2]-.08],[1,.92,.75],1.1);
   o(b,G.beamO,C(M.t(x,(Y0+Y1)/2+.9,Z+.75),M.rx(.32),M.s(2.6,Y1-Y0+.6,1.2)),[1,.9,.7],{tr:1,a:.05,unlit:1})}
  EXTL.push([X0+3,Y1+.5,Z+1.4,1.1],[X1-3,Y1+.5,Z+1.4,1.1]);}
