 // ======================= Stadtplan (Taste M / Knopf "Map"): gefalteter Papierplan im 80er-Stil =======================
 const MAP=(()=>{const S={on:false};
  const css=document.createElement("style");css.textContent=`.mapV{cursor:none;position:fixed;inset:0;z-index:35;display:grid;place-items:center;background:rgba(10,10,14,.62);padding:calc(var(--sat) + 10px) 10px calc(env(safe-area-inset-bottom,0px) + 10px)}
  .mapV[hidden]{display:none}.mapV canvas{position:static!important;inset:auto!important;margin:auto;width:min(96vw,calc((100vh - 30px) * 4 / 3));height:auto;box-shadow:0 20px 60px rgba(0,0,0,.6);transform:translateY(115vh) rotate(-14deg);transition:transform .7s cubic-bezier(.2,.85,.25,1);border-radius:2px;touch-action:none}
  .mapV{transition:background-color .5s}.mapV:not(.show){background:rgba(10,10,14,0)}.mapV.show canvas{transform:translateY(0) rotate(-.6deg)}.mapV .x{transition:opacity .4s}.mapV:not(.show) .x{opacity:0}
  @media(prefers-reduced-motion:reduce){.mapV canvas{transition:none}}
  .mapV .x{position:absolute;top:calc(var(--sat) + 12px);right:calc(var(--sar) + 14px)}`;document.head.append(css);
  const wrap=document.createElement("div");wrap.className="mapV";wrap.hidden=true;const cvm=document.createElement("canvas");cvm.width=1600;cvm.height=1200;wrap.append(cvm);
  const xb=document.createElement("button");xb.className="ghost x";xb.textContent="Close (M)";xb.style.pointerEvents="none";xb.onclick=e=>{e.stopPropagation();close()};wrap.append(xb);document.body.append(wrap);
  wrap.addEventListener("click",e=>{if(e.target===wrap)close()});
  // Weltkoordinaten -> Plan: oben = hinten (+z), links = +x (wie von der Hauptstraße aus gesehen)
  const W=1600,H=1200,X0=-96,X1=96,Z0=-46,Z1=96,sc=Math.min((W-120)/(X1-X0),(H-170)/(Z1-Z0)),ox=W/2,oy=60+(Z1)*sc;
  const px=x=>ox-x*sc,pz=z=>oy-z*sc;
  const PLACES=[["flomado. museum",-19.8,19.8,-43,3,"#c9b98f"],["casino",12.75,29.25,37.5,52,"#d98c7a"],["flomado. stores",-13.05,12.65,37.5,44.5,"#e0c27a"],
   ["Richards Shop",-29.65,-13.15,37.5,57.5,"#b9a08a"],["Rush Hour Coffee",-12,12,47,58,"#9fc28f"],["The Low Note",16,32,72.5,86,"#a39ac9"],["Side B Records",-2,12,72.5,84,"#8fb9c9"],["RS Motors",-33.5,-4,72.5,92.5,"#c9a08f"],["Bob's Gaming",45.5,54.5,51.5,61.5,"#c9a0d9"],["the fresh cut",45.5,54.5,40.5,50,"#a0c4d9"],["ai-slop shop",-90.5,-45.5,36.5,69.5,"#cfd98a"]];
  const draw=()=>{const x=cvm.getContext("2d"),r=R(84);
   x.fillStyle="#efe4c6";x.fillRect(0,0,W,H);for(let i=0;i<9000;i++){x.fillStyle=`rgba(120,95,50,${r()*.06})`;x.fillRect(r()*W,r()*H,2,2)}
   /* Grünflächen-Raster */x.strokeStyle="rgba(120,140,90,.18)";x.lineWidth=1;for(let i=0;i<W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=0;j<H;j+=40){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}
   const rect=(a,b2,c,d,f,s,lw)=>{const L=px(Math.max(a,b2)),R2=px(Math.min(a,b2)),T=pz(Math.max(c,d)),B2=pz(Math.min(c,d));if(f){x.fillStyle=f;x.fillRect(L,T,R2-L,B2-T)}if(s){x.strokeStyle=s;x.lineWidth=lw||3;x.strokeRect(L,T,R2-L,B2-T)}};
   /* Straßen */const ROAD="#f7d56a",road=(a,b2,c,d)=>{rect(a,b2,c,d,"#fff7dd");rect(a+(a<b2?3:-3),b2+(a<b2?-3:3),c+(c<d?3:-3),d+(c<d?-3:3),ROAD)};
   rect(X0,X1,17.5,30.5,"#fff7dd");rect(X0,X1,20.5,27.5,ROAD);for(const s of[-1,1]){rect(s*34.5,s*47.5,Z0,71.5,"#fff7dd");rect(s*37.5,s*44.5,Z0,68.5,ROAD)}rect(-47.5,47.5,58.5,71.5,"#fff7dd");rect(-44.5,44.5,61.5,68.5,ROAD);
   x.setLineDash([10,8]);for(const[a,b2,c,d]of[[X0,X1,20.5,27.5],[-44.5,44.5,61.5,68.5],[37.5,44.5,Z0,68.5],[-44.5,-37.5,Z0,68.5]])rect(a,b2,c,d,null,"#7a6a3a",2);x.setLineDash([]);
   /* keine Mittellinien auf dem Plan */
   /* Parkplätze */for(const[a,b2,c,d]of[[17.4,33.4,31,37.5],[13,34.45,52.75,58.45]]){rect(a,b2,c,d,"#d9d2bd","#5a5040",2);x.fillStyle="#1f4ea8";x.font="800 30px 'Courier New',monospace";x.textAlign="center";x.textBaseline="middle";x.fillText("P",(px(a)+px(b2))/2,(pz(c)+pz(d))/2)}
   /* Gebäude mit Schraffur */for(const[n,a,b2,c,d,f]of PLACES){rect(a,b2,c,d,f,"#3a3226",4);x.save();x.beginPath();x.rect(px(b2),pz(d),px(a)-px(b2),pz(c)-pz(d));x.clip();x.strokeStyle="rgba(58,50,38,.18)";x.lineWidth=2;for(let i=-H;i<W;i+=14){x.beginPath();x.moveTo(i,0);x.lineTo(i+H,H);x.stroke()}x.restore()}
   x.strokeStyle="#3a3226";x.lineWidth=2;for(const xs of[4.1,-4.5]){x.beginPath();x.moveTo(px(xs),pz(44.5));x.lineTo(px(xs),pz(37.5));x.stroke()}
   /* Namen (Schreibmaschine) */x.textAlign="center";x.textBaseline="middle";for(const[n,a,b2,c,d]of PLACES){const cx=(px(a)+px(b2))/2,cy=(pz(c)+pz(d))/2,wpx=Math.abs(px(a)-px(b2));let fs=26;x.font=`700 ${fs}px 'Courier New',monospace`;while(x.measureText(n).width>wpx*1.9&&fs>14){fs--;x.font=`700 ${fs}px 'Courier New',monospace`}
    const lines=x.measureText(n).width>wpx-10&&n.includes(" ")?[n.slice(0,n.lastIndexOf(" ")),n.slice(n.lastIndexOf(" ")+1)]:[n];const lw=Math.max(...lines.map(l=>x.measureText(l).width))+14;
    x.fillStyle="rgba(247,240,220,.92)";x.fillRect(cx-lw/2,cy-lines.length*fs*.62-4,lw,lines.length*fs*1.24+8);x.fillStyle="#241d14";lines.forEach((l,i)=>x.fillText(l.toUpperCase(),cx,cy+(i-(lines.length-1)/2)*fs*1.2))}
   x.font="italic 700 24px Georgia, serif";x.fillStyle="#5a4a2a";x.fillText("MAIN STREET",px(0),pz(24));x.fillText("BACK STREET",px(0),pz(65));x.save();for(const s of[-1,1]){x.save();x.translate(px(s*41),pz(-30));x.rotate(-Math.PI/2);x.fillText("SIDE STREET",0,0);x.restore()}x.restore();
   /* Falzlinien, Rahmen, Titel, Kompass, Maßstab */x.strokeStyle="rgba(90,70,40,.22)";x.lineWidth=3;for(const fx of[W/3,2*W/3]){x.beginPath();x.moveTo(fx,0);x.lineTo(fx,H);x.stroke()}x.beginPath();x.moveTo(0,H/2);x.lineTo(W,H/2);x.stroke();
   x.strokeStyle="#241d14";x.lineWidth=6;x.strokeRect(14,14,W-28,H-28);x.lineWidth=2;x.strokeRect(24,24,W-48,H-48);
   x.fillStyle="#b3171d";x.fillRect(W-430,36,394,96);x.fillStyle="#f7f0dc";x.textAlign="center";x.font="900 40px 'Courier New',monospace";x.fillText("CITY MAP",W-233,72);x.font="700 22px 'Courier New',monospace";x.fillText("museum district · 1984",W-233,110);
   {const cx=110,cy=H-120;x.strokeStyle="#241d14";x.lineWidth=3;x.beginPath();x.arc(cx,cy,52,0,7);x.stroke();x.fillStyle="#241d14";x.beginPath();x.moveTo(cx,cy-62);x.lineTo(cx-14,cy);x.lineTo(cx+14,cy);x.fill();x.fillStyle="#efe4c6";x.beginPath();x.moveTo(cx,cy+62);x.lineTo(cx-14,cy);x.lineTo(cx+14,cy);x.fill();x.stroke();x.fillStyle="#241d14";x.font="800 26px 'Courier New',monospace";x.fillText("N",cx,cy-80)}
   {const L=20*sc,x0=210,y0=H-70;x.fillStyle="#241d14";x.fillRect(x0,y0,L,10);x.fillStyle="#efe4c6";x.fillRect(x0+L/2,y0+2,L/2-2,6);x.fillStyle="#241d14";x.font="700 20px 'Courier New',monospace";x.textAlign="left";x.fillText("0        20 m",x0,y0-14)}
   /* Markierungen ohne Text (Legende unten rechts) */
   const you=(X,Y,ang,k)=>{x.save();x.translate(X,Y);x.rotate(ang);x.scale(k,k);x.fillStyle="#d0201a";x.strokeStyle="#f7f0dc";x.lineWidth=3;x.beginPath();x.moveTo(0,-26);x.lineTo(-15,14);x.lineTo(0,6);x.lineTo(15,14);x.closePath();x.fill();x.stroke();x.restore()};
   const car=(X,Y,ang,k)=>{x.save();x.translate(X,Y);x.rotate(ang);x.scale(k,k);x.fillStyle="#1f4ea8";x.strokeStyle="#f7f0dc";x.lineWidth=3;x.fillRect(-10,-19,20,38);x.strokeRect(-10,-19,20,38);x.fillStyle="#9fc0ff";x.fillRect(-7,-12,14,7);x.restore()};
   if(CAR.x<5e4)car(px(CAR.x),pz(CAR.z),-CAR.h+Math.PI,1);you(px(P.x),pz(P.z),-P.yaw+Math.PI,1.1);
   {const lx=W-430,ly=H-238,lw=394,lh=200;x.fillStyle="rgba(247,240,220,.96)";x.fillRect(lx,ly,lw,lh);x.strokeStyle="#241d14";x.lineWidth=3;x.strokeRect(lx,ly,lw,lh);
    x.fillStyle="#241d14";x.font="900 24px 'Courier New',monospace";x.textAlign="left";x.textBaseline="middle";x.fillText("LEGEND",lx+20,ly+30);x.fillRect(lx+20,ly+48,lw-40,2);
    you(lx+42,ly+86,0,.95);car(lx+42,ly+132,0,.85);x.fillStyle="#d9d2bd";x.fillRect(lx+26,ly+158,32,30);x.strokeStyle="#5a5040";x.lineWidth=2;x.strokeRect(lx+26,ly+158,32,30);x.fillStyle="#1f4ea8";x.font="800 24px 'Courier New',monospace";x.textAlign="center";x.fillText("P",lx+42,ly+174);
    x.fillStyle="#241d14";x.textAlign="left";x.font="700 22px 'Courier New',monospace";x.fillText("you are here",lx+80,ly+88);x.fillText("your car",lx+80,ly+132);x.fillText("parking",lx+80,ly+174)}};
  let hideT=0;const open=()=>{if(!started||modal||S.on)return;S.on=true;keys.clear();draw();clearTimeout(hideT);wrap.hidden=false;void wrap.offsetWidth;wrap.classList.add("show")};/* Maus bleibt gefangen: kein Zeiger auf der Karte */
  const close=()=>{if(!S.on)return;S.on=false;wrap.classList.remove("show");hideT=setTimeout(()=>{if(!S.on)wrap.hidden=true},700);if(!TOUCH&&!modal&&!document.pointerLockElement)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}};
  addEventListener("keydown",e=>{const k=e.key.toLowerCase();if(S.on){e.stopImmediatePropagation();if(k==="m"||k==="escape"||k==="e")close();return}if(k==="m"&&!TOUCH&&!e.repeat&&started&&!modal&&!MODS.some(m=>m!==MAP&&m.ui&&m.ui())&&!PNO.busy()){e.stopImmediatePropagation();open()}},true);
  STEPS.push(()=>{if(S.on&&performance.now()%500<20)draw()});
  return{ui:()=>S.on}})();
 MODS.push(MAP);
