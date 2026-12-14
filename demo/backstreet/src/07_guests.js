 // ======================= Gäste: sitzen im Café und in der Jazzbar, Kleidung aus den flomado.-Läden =======================
 {const pick=(b,n,seed,pred)=>{const r=R(seed),list=SEATS.filter(s=>s.b===b&&(!pred||pred(s)));const out=[];while(out.length<n&&list.length){const i=Math.floor(r()*list.length);out.push(list.splice(i,1)[0])}return out};
  const G1=[...pick(CAF,7,17,s=>!(s.z>58)),...pick(CAF,1,23,s=>s.z>58),...pick(JAZ,6,31,s=>s.lab!=="sit at the bar"),...pick(JAZ,3,37,s=>s.lab==="sit at the bar")];
  /* Shirt 1 schwarz 2 weiß 3 orange · Jeans 1 hellblau 2 dunkelblau 3 schwarz · Schuhe 1 weiß 2 schwarz 4 silber */const SHIRT=[1,2,3,2,1,1,2,3,1,2,1,3,2,1,2,3,1],JEANS=[2,1,3,2,1,3,1,2],SHOE=[1,2,1,4,2,1,2];const r=R(99),TONE=[[1.1,1.1,1.1],[1.12,1.04,.96],[1.02,.96,.9],[1.15,1.1,1.02]];
  const guests=G1.map((s,i)=>{s.npc=1;const code=SHIRT[i%SHIRT.length]*100+JEANS[i%JEANS.length]*10+SHOE[i%SHOE.length];/* nur Alltagsware, kein Gold */const f=[Math.sin(s.yaw),Math.cos(s.yaw)];
   const bar=s.lab==="sit at the bar",win=s.lab==="sit at the window",cafe=s.b===CAF,d=bar?.62:win?.5:.42,cupY=bar?1.135:win?1.1:s.fy+.765;
   return{s,b:Object.assign([],{22:code}),tone:TONE[i%4],ph:r()*6.28,cup:[s.x+f[0]*d,cupY,s.z+f[1]*d],cafe}});
  NPCS.push((D,t)=>{if(!CAMV)return;for(const g of guests){const s=g.s;if(Math.hypot(CAMV.e[0]-s.x,CAMV.e[2]-s.z)>45)continue;const drop=.9-(s.top-s.fy),sip=Math.max(0,Math.sin(t*.35+g.ph))**8;
    const fg=figure(D,C(M.t(s.x,s.fy-drop,s.z),M.ry(s.yaw+Math.sin(t*.23+g.ph)*.06)),g.tone,0,0,t,{st:1,rc:.28,rr:.28+sip*.55,lr:.25,suit:CASINO.game.peerOutfit(g.b,false)});CASINO.game.peerLogo(D,fg,g.b,false);
    const c=g.cup;if(g.cafe){D.push({g:G.cyl16,m:C(M.t(c[0],c[1]+.045,c[2]),M.s(.085,.09,.085)),c:hex("#f6f4ef")});D.push({g:G.cyl16,m:C(M.t(c[0],c[1]+.088,c[2]),M.s(.074,.006,.074)),c:hex("#3a2112")});D.push({g:G.cyl16,m:C(M.t(c[0],c[1]+.004,c[2]),M.s(.15,.008,.15)),c:hex("#f6f4ef")})}
    else{D.push({g:G.cyl16,m:C(M.t(c[0],c[1]+.045,c[2]),M.s(.08,.09,.08)),c:[.85,.9,.92],tr:1,a:.45});D.push({g:G.cyl16,m:C(M.t(c[0],c[1]+.03,c[2]),M.s(.07,.05,.07)),c:[.75,.42,.12]})}}});}
