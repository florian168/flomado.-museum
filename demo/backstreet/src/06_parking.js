 // ======================= Parkplatz hinter dem Casino (ganze Länge, Einfahrt von der Hinterstraße) =======================
 {const b=mkB({name:"park",virt:1,x0:13,x1:34.45,z0:52.75,z1:58.45,H:0,SF:0}),X0=13.0,X1=34.45,Z0=52.75,ZB=58.45,ASP="#2c2d31",LN="#e9e6dc";
  bx(b,X0,X1,0,.04,Z0,ZB,ASP,{ext:1});/* Gehwege ringsum bleiben wie vorher */
  const n=8,w=(X1-X0-.2)/n;for(let i=0;i<=n;i++){const x=X0+.1+i*w;bx(b,x-.06,x+.06,.04,.046,Z0+.15,ZB,LN,{ext:1})}
    for(let i=0;i<n;i++){const x=X0+.1+(i+.5)*w;bx(b,x-.75,x+.75,.04,.2,Z0+.25,Z0+.45,"#8a8a86",{ext:1})}/* Radstopper */
  // P-Schild an der Einfahrt + Wandlampen an der Casino-Rückwand
  {const x=35.0,z=59.0;o(b,G.cyl,segM([x,0,z],[x,2.6,z],.04),"#3a3d42",{ext:1});o(b,G.box,C(M.t(x,2.75,z),M.s(.6,.6,.05)),"#1f4ea8",{ext:1});
   o(b,G.quad,C(M.t(x,2.75,z+.03),M.s(.5,.5,1)),[1,1,1],{tex:cvF(128,128,(x2,w2,h2)=>{x2.fillStyle="#1f4ea8";x2.fillRect(0,0,w2,h2);x2.fillStyle="#fff";x2.font="800 96px Inter, Arial";x2.textAlign="center";x2.textBaseline="middle";x2.fillText("P",w2/2,h2/2+6)}),ext:1});COL.push([x-.1,x+.1,z-.1,z+.1,3])}
  for(const x of[15.5,21,26.5])sconce(b,x,3.1,52.62,0,1);
  {const x=34.1,z=53.2;o(b,G.cyl,segM([x,0,z],[x,4.4,z],.06),"#2a2a2a",{ext:1});o(b,G.box,C(M.t(x,4.45,z+.35),M.s(.3,.08,.8)),"#2a2a2a",{ext:1});o(b,G.box,C(M.t(x,4.4,z+.5),M.s(.22,.02,.4)),[1,.92,.75],{unlit:1});LIGHTS.add([x,4.38,z+.5],[1,.85,.6],1.6);EXTL.push([x,4.2,z+.8,1.0]);COL.push([x-.12,x+.12,z-.12,z+.12,5])}}
