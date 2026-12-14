// ===== Hinterstraße (Demo): flomado. coffee · the seventh chord (Jazz) · flomado. records · RS Motors =====
// Eigener Shader wie Casino/Läden: 10 Innenlichter pro Haus + 6 Außenlichter (nächste Laternen/Fassadenlampen).
const BACK=(()=>{
 const I4b=M.I(),col=c=>typeof c==="string"?hex(c):c,now=()=>performance.now()/1000;
 const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
 const BLD=[],SEATS=[];let TKN=0;
 /* Sitzplatz: top = Sitzhöhe (Welt-y), fy = Boden darunter, yaw = Blickrichtung */
 const seat=(b,x,z,yaw,top,fy,lab)=>SEATS.push({b,x,z,yaw,top,fy,lab:lab||"sit down"});
 const mkB=(o)=>{const b={L:[],LT:new Float32Array(64),lt:[],doors:[],dyn:null,...o};BLD.push(b);return b};
 const EXTL=[];/* Fassadenlampen [x,y,z,w] */
 // --- Geometrie ---
 const boxT=(x0,x1,y0,y1,z0,z1,tu,tv)=>{const P=[],N=[],Uv=[],Ix=[],cx=(x0+x1)/2,cy=(y0+y1)/2,cz=(z0+z1)/2,hx=(x1-x0)/2,hy=(y1-y0)/2,hz=(z1-z0)/2;
  for(const[n,u,v,hn,hu,hv,ou,ov]of[[[0,0,1],[1,0,0],[0,1,0],hz,hx,hy,x0,y0],[[0,0,-1],[-1,0,0],[0,1,0],hz,hx,hy,-x1,y0],[[1,0,0],[0,0,-1],[0,1,0],hx,hz,hy,-z1,y0],[[-1,0,0],[0,0,1],[0,1,0],hx,hz,hy,z0,y0],[[0,1,0],[1,0,0],[0,0,-1],hy,hx,hz,x0,-z1],[[0,-1,0],[1,0,0],[0,0,1],hy,hx,hz,x0,z0]]){
   const b=P.length/3;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(cx+n[0]*hn+u[0]*a*hu+v[0]*c*hv,cy+n[1]*hn+u[1]*a*hu+v[1]*c*hv,cz+n[2]*hn+u[2]*a*hu+v[2]*c*hv);N.push(...n);Uv.push((ou+(a+1)*hu)/tu,(ov+(c+1)*hv)/tv)}Ix.push(b,b+1,b+2,b,b+2,b+3)}return mk(P,N,Uv,Ix)};
 /* Ohrenschneiden: einfaches Polygon (xz) triangulieren */
 const earcut=pts=>{const n=pts.length,idx=[...Array(n).keys()],out=[];let area=0;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];area+=a[0]*b[1]-b[0]*a[1]}if(area<0)idx.reverse();
  const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),inT=(p,a,b,c)=>cr(a,b,p)>=0&&cr(b,c,p)>=0&&cr(c,a,p)>=0;let guard=0;
  while(idx.length>3&&guard++<5000){let cut=false;for(let i=0;i<idx.length;i++){const i0=idx[(i+idx.length-1)%idx.length],i1=idx[i],i2=idx[(i+1)%idx.length],a=pts[i0],b=pts[i1],c=pts[i2];if(cr(a,b,c)<=1e-9)continue;
    if(idx.some(j=>j!==i0&&j!==i1&&j!==i2&&inT(pts[j],a,b,c)))continue;out.push(i0,i1,i2);idx.splice(i,1);cut=true;break}if(!cut)break}if(idx.length===3)out.push(...idx);return{tris:out,ccw:area>=0}};
 /* Prisma aus Grundriss (Punkte [x,z]) von y0 bis y1 */
 const prism=(pts,y0,y1)=>{const P=[],N=[],Uv=[],Ix=[],{tris}=earcut(pts);
  for(const[y,ny]of[[y1,1],[y0,-1]]){const b=P.length/3;for(const p of pts){P.push(p[0],y,p[1]);N.push(0,ny,0);Uv.push(p[0],p[1])}for(let i=0;i<tris.length;i+=3)ny>0?Ix.push(b+tris[i],b+tris[i+2],b+tris[i+1]):Ix.push(b+tris[i],b+tris[i+1],b+tris[i+2])}
  let area=0;for(let i=0;i<pts.length;i++){const a=pts[i],c=pts[(i+1)%pts.length];area+=a[0]*c[1]-c[0]*a[1]}const s=area>=0?1:-1;
  for(let i=0;i<pts.length;i++){const a=pts[i],c=pts[(i+1)%pts.length],dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz)||1,nx=dz/l*s,nz=-dx/l*s,b=P.length/3;
   P.push(a[0],y0,a[1],c[0],y0,c[1],c[0],y1,c[1],a[0],y1,a[1]);for(let k=0;k<4;k++){N.push(nx,0,nz);Uv.push(0,0)}Ix.push(b,b+2,b+1,b,b+3,b+2)}
  /* Ausrichtung prüfen: Dreieck 0 muss nach oben zeigen */return mk(P,N,Uv,Ix)};
 const quadUV=(w,h,u0,v0,u1,v1)=>mk([-w/2,-h/2,0,w/2,-h/2,0,w/2,h/2,0,-w/2,h/2,0],[0,0,1,0,0,1,0,0,1,0,0,1],[u0,v0,u1,v0,u1,v1,u0,v1],[0,1,2,0,2,3]);
 const torusG=(R,r,S,T)=>{const P=[],N=[],Uv=[],Ix=[];for(let i=0;i<=S;i++){const a=i/S*Math.PI*2;for(let j=0;j<=T;j++){const b=j/T*Math.PI*2,cx=Math.cos(a),cz=Math.sin(a),x=(R+r*Math.cos(b))*cx,z=(R+r*Math.cos(b))*cz,y=r*Math.sin(b);P.push(x,y,z);N.push(Math.cos(b)*cx,Math.sin(b),Math.cos(b)*cz);Uv.push(0,0)}}
  for(let i=0;i<S;i++)for(let j=0;j<T;j++){const a=i*(T+1)+j,b=a+T+1;Ix.push(a,a+1,b,b,a+1,b+1)}return mk(P,N,Uv,Ix)};
 /* Drehkörper aus Profil [[r,y],...] (r,y in Einheiten); S Segmente, rot Startwinkel, flat = kantige Seiten (eckige Flaschen); a0/a1 Winkelbereich mit UV fürs Etikett */
 const lathe=(prof,S,{flat=0,rot=0,a0=0,a1=Math.PI*2,caps=1,fu=0}={})=>{const P=[],N=[],Uv=[],Ix=[],full=a1-a0>6.28;const ang=j=>a0+rot+(a1-a0)*j/S;
  for(let i=0;i+1<prof.length;i++){const[r0,y0]=prof[i],[r1,y1]=prof[i+1];for(let j=0;j<S;j++){const f0=ang(j),f1=ang(j+1),b0=P.length/3;const pt=(r,y,f)=>[Math.cos(f)*r,y,Math.sin(f)*r];
    const nn=f=>{const dy=y1-y0,dr=r1-r0,l=Math.hypot(dy,dr)||1;return[Math.cos(f)*dy/l,-dr/l,Math.sin(f)*dy/l]},fm=(f0+f1)/2;
    const U=v=>fu?1-v:v;const q=[[r0,y0,f0,U(j/S),i/(prof.length-1)],[r0,y0,f1,U((j+1)/S),i/(prof.length-1)],[r1,y1,f1,U((j+1)/S),(i+1)/(prof.length-1)],[r1,y1,f0,U(j/S),(i+1)/(prof.length-1)]];
    for(const[r,y,f,u,v]of q){P.push(...pt(r,y,f));N.push(...nn(flat?fm:f));Uv.push(u,v)}Ix.push(b0,b0+2,b0+1,b0,b0+3,b0+2)}}
  if(caps&&full)for(const[k,up]of[[0,0],[prof.length-1,1]]){const[r,y]=prof[k];if(r<=0)continue;const c=P.length/3;P.push(0,y,0);N.push(0,up?1:-1,0);Uv.push(.5,.5);for(let j=0;j<=S;j++){const f=ang(j);P.push(Math.cos(f)*r,y,Math.sin(f)*r);N.push(0,up?1:-1,0);Uv.push(.5,.5)}
   for(let j=0;j<S;j++)up?Ix.push(c,c+2+j,c+1+j):Ix.push(c,c+1+j,c+2+j)}
  return mk(P,N,Uv,Ix)};
 G.torC=G.torC||torusG(.5,.08,20,8);G.cone32=cylT(.5,.04,32,false);G.rimT=torusG(.5,.035,48,6);G.beamO=(()=>{const P=[],N=[],Uv=[],I=[],S=40;for(let j=0;j<=S;j++){const f=j/S*Math.PI*2,c=Math.cos(f),s=Math.sin(f);P.push(c*.5,-.5,s*.5,c*.06,.5,s*.06);N.push(c,0,s,c,0,s);Uv.push(0,0,0,0)}for(let j=0;j<S;j++){const a=j*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}return mk(P,N,Uv,I)})();G.ringT=torusG(.5,.006,64,4);G.cyl48=cylT(.5,.5,48,false);G.cyl16=G.cyl16||cylT(.5,.5,16,false);G.sph8=G.sphL||G.sph;
 // --- Texturen (mit Neuzeichnen, sobald die Webfonts geladen sind) ---
 const upT=(t,c)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);const pot=n=>(n&(n-1))===0;
  if(pot(c.width)&&pot(c.height)){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT)}
  else{gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}};
 const cvF=(w,h,fn)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const t=gl.createTexture();const draw=()=>{const x=c.getContext("2d");x.clearRect(0,0,w,h);fn(x,w,h);upT(t,c)};draw();try{document.fonts&&document.fonts.ready.then(()=>setTimeout(draw,50))}catch(e){}t.cv=c;t.redraw=draw;return t};
 const noiseFill=(x,w,h,r,a,n)=>{for(let i=0;i<(n||900);i++){x.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:255},${r()<.5?0:255},${a*r()})`;x.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)}};
 const woodL=(x,w,h,r,a)=>{for(let i=0;i<60;i++){x.strokeStyle=`rgba(${r()<.5?20:90},${r()<.5?8:40},0,${a*(.3+r()*.7)})`;x.lineWidth=.6+r()*1.4;x.beginPath();let py=r()*h;x.moveTo(0,py);for(let X=0;X<=w;X+=16){py+=(r()-.5)*2.2;x.lineTo(X,py)}x.stroke()}};
 const brickTex=(base,mort,seed)=>cvF(256,256,(x,w,h)=>{const r=R(seed||9);x.fillStyle=mort;x.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=-1;i<5;i++){const ox=(j%2)*32,b=base(r);x.fillStyle=b;x.fillRect(i*64+ox+2,j*16+2,60,12);if(r()<.2){x.fillStyle="rgba(0,0,0,.18)";x.fillRect(i*64+ox+2+r()*40,j*16+2,8+r()*20,12)}}noiseFill(x,w,h,r,.08,1500)});
 // --- Material-Helfer: b = Gebäude, ex.ext=1 -> Außenlicht ---
 const o=(b,g,m,c,ex={})=>{b.L.push({g,m,c:col(c),...ex});};
 const bx=(b,x0,x1,y0,y1,z0,z1,c,ex)=>o(b,G.box,B(Math.min(x0,x1),Math.max(x0,x1),y0,y1,Math.min(z0,z1),Math.max(z0,z1)),c,ex);
 const mat=(b,x0,x1,y0,y1,z0,z1,mt,ext)=>{if(!mt)return;const X0=Math.min(x0,x1),X1=Math.max(x0,x1),Z0=Math.min(z0,z1),Z1=Math.max(z0,z1);
  if(mt.tex)o(b,boxT(X0,X1,y0,y1,Z0,Z1,mt.tu||1,mt.tv||1),I4b,mt.c||[1,1,1],{tex:mt.tex,ext:ext?1:0});else bx(b,X0,X1,y0,y1,Z0,Z1,mt.c||mt,ext?{ext:1}:undefined)};
 const solid=(x0,x1,z0,z1,top,y0=0)=>{COL.push([Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1),top]);CAM.push([Math.min(x0,x1),Math.max(x0,x1),y0,top,Math.min(z0,z1),Math.max(z0,z1)])};
 /* Wand: axis "z" = Wand liegt quer (Fläche ⟂ z, läuft in x), axis "x" = Wand läuft in z. fo = Außenfläche, dir = Richtung nach innen (±1), t = Dicke.
    holes: [u0,u1,y0,y1,kind] kind "door" (keine Kollision) | "win" (Glas, Kollision). */
 const wall=(b,axis,fo,dir,t,u0,u1,y0,y1,holes,outM,inM,opt={})=>{const us=new Set([u0,u1]);for(const h of holes){us.add(h[0]);us.add(h[1])}const U=[...us].filter(u=>u>=u0&&u<=u1).sort((a,b)=>a-b);
  const piece=(ua,ub,ya,yb)=>{if(ub-ua<1e-4||yb-ya<1e-4)return;const n0=fo,n1=fo+dir*t/2,n2=fo+dir*t;
   const put=(na,nb,mt,ext)=>axis==="z"?mat(b,ua,ub,ya,yb,na,nb,mt,ext):mat(b,na,nb,ya,yb,ua,ub,mt,ext);put(n0,n1,outM,1);put(n1,n2,inM,0);
   if(ya<1.9){const top=yb;axis==="z"?COL.push([ua,ub,Math.min(n0,n2),Math.max(n0,n2),top]):COL.push([Math.min(n0,n2),Math.max(n0,n2),ua,ub,top])}
   axis==="z"?CAM.push([ua,ub,ya,yb,Math.min(n0,n2),Math.max(n0,n2)]):CAM.push([Math.min(n0,n2),Math.max(n0,n2),ya,yb,ua,ub])};
  for(let i=0;i<U.length-1;i++){const ua=U[i],ub=U[i+1],um=(ua+ub)/2,h=holes.find(h=>um>h[0]&&um<h[1]);if(!h){piece(ua,ub,y0,y1);continue}
   piece(ua,ub,y0,h[2]);piece(ua,ub,h[3],y1);
   if(h[4]==="win"){const n0=fo,n2=fo+dir*t;axis==="z"?COL.push([ua,ub,Math.min(n0,n2),Math.max(n0,n2),h[3]]):COL.push([Math.min(n0,n2),Math.max(n0,n2),ua,ub,h[3]]);
    axis==="z"?CAM.push([ua,ub,h[2],h[3],Math.min(n0,n2),Math.max(n0,n2)]):CAM.push([Math.min(n0,n2),Math.max(n0,n2),h[2],h[3],ua,ub])}}};
 /* Glasscheibe mit Rahmen in einer Wandöffnung */
 const pane=(b,axis,fc,u0,u1,y0,y1,frameC,tint,nm)=>{const fw=.05,mul=Math.max(1,Math.round((u1-u0)/(nm||2.2)));
  const B2=(ua,ub,ya,yb,d)=>axis==="z"?bx(b,ua,ub,ya,yb,fc-d,fc+d,frameC,{ext:1}):bx(b,fc-d,fc+d,ya,yb,ua,ub,frameC,{ext:1});
  u0+=.003;u1-=.003;y0+=.003;y1-=.003;B2(u0,u1,y0,y0+fw,.07);B2(u0,u1,y1-fw,y1,.07);B2(u0,u0+fw,y0,y1,.07);B2(u1-fw,u1,y0,y1,.07);for(let k=1;k<mul;k++){const u=u0+(u1-u0)*k/mul;B2(u-.025,u+.025,y0,y1,.06)}
  axis==="z"?bx(b,u0+fw,u1-fw,y0+fw,y1-fw,fc-.008,fc+.008,tint||[.62,.72,.78],{tr:1,a:.13,unlit:1}):bx(b,fc-.008,fc+.008,y0+fw,y1-fw,u0+fw,u1-fw,tint||[.62,.72,.78],{tr:1,a:.13,unlit:1})};
 /* automatische Schiebetür (2 Flügel) in einer z-Wand: x0..x1, Fläche bei z=fc */
 const slideDoor=(b,x0,x1,fc,y1,frameC)=>{const d={x0,x1,fc,y1,k:0,frameC:col(frameC||"#1a1a1a"),col:[x0,x1,fc-.12,fc+.12,2.6]};COL.push(d.col);b.doors.push(d);
  bx(b,x0+.004,x1-.004,y1-.085,y1-.004,fc-.14,fc+.14,frameC||"#1a1a1a",{ext:1});for(const x of[x0+.004,x1-.066])bx(b,x,x+.062,.004,y1-.085,fc-.14,fc+.14,frameC||"#1a1a1a",{ext:1});d.x0=x0+.066;d.x1=x1-.066;d.yt=y1-.085;return d};/* Rahmen innen in der Öffnung, steht vor der Wand → keine deckungsgleichen Flächen */
 /* Schiebetür in einer x-Wand (Front zur Seitenstraße): z0..z1, Fläche bei x=fc */
 const slideDoorX=(b,z0,z1,fc,y1,frameC)=>{const d={ax:"x",x0:z0,x1:z1,fc,y1,k:0,frameC:col(frameC||"#1a1a1a"),col:[fc-.12,fc+.12,z0,z1,2.6]};COL.push(d.col);b.doors.push(d);
  bx(b,fc-.14,fc+.14,y1-.085,y1-.004,z0+.004,z1-.004,frameC||"#1a1a1a",{ext:1});for(const z of[z0+.004,z1-.066])bx(b,fc-.14,fc+.14,.004,y1-.085,z,z+.062,frameC||"#1a1a1a",{ext:1});d.x0=z0+.066;d.x1=z1-.066;d.yt=y1-.085;return d};
 /* Pendelleuchte: Glühbirne (Drehkörper) sitzt direkt in der Fassung, Kabel endet oben in der Fassung */
 let BULB=null;const hang=(b,x,z,ytop,ylamp,globe,glow)=>{BULB=BULB||lathe([[0,-.5],[.3,-.47],[.46,-.36],[.5,-.2],[.47,0],[.36,.16],[.24,.28],[.2,.36],[.2,.42]],20);
  const r=globe/2,neck=ylamp+.42*globe,sh=.07;/* Hals der Birne */o(b,BULB,C(M.t(x,ylamp,z),M.s(globe,globe,globe)),glow||[1,.86,.6],{unlit:1});
  o(b,G.cyl16,C(M.t(x,neck-.008+sh/2,z),M.s(.2*globe*2+.012,sh,.2*globe*2+.012)),"#8a6a3a");/* Fassung, unten über den Birnenhals geschoben */o(b,G.cyl16,C(M.t(x,neck-.008+sh+.006,z),M.s(.03,.012,.03)),"#2a2522");
  o(b,G.cyl,segM([x,ytop,z],[x,neck-.008+sh+.01,z],.006),"#1a1a1a");o(b,G.cyl16,C(M.t(x,ytop-.02,z),M.s(.09,.04,.09)),"#1a1a1a");/* Baldachin */LIGHTS.add([x,ylamp,z],[1,.82,.55],globe*3.2)};
 const sconce=(b,x,y,z,nx,nz)=>{o(b,G.box,C(M.t(x,y,z),M.ry(Math.atan2(nx,nz)),M.s(.14,.24,.05)),"#1b1b1b",{ext:1});o(b,G.sph8,C(M.t(x+nx*.14,y+.03,z+nz*.14),M.s(.16,.2,.16)),[1,.9,.7],{unlit:1});LIGHTS.add([x+nx*.14,y+.03,z+nz*.14],[1,.8,.5],1.1);EXTL.push([x+nx*.4,y,z+nz*.4,.75])};
 const sign=(b,tex,x,y,z,ry,w,h,ex={})=>o(b,G.quad,C(M.t(x,y,z),M.ry(ry),M.s(w,h,1)),[1,1,1],{tex,unlit:1,tr:1,...ex});
 const chair=(b,x,z,yaw,c,seatC,y0=0)=>{const m=C(M.t(x,y0,z),M.ry(yaw)),p=(mm,cc)=>o(b,G.box,C(m,mm),cc);p(C(M.t(0,.46,0),M.s(.42,.04,.42)),seatC||c);p(C(M.t(0,.75,-.19),M.s(.42,.5,.035)),c);
  for(const sx of[-1,1])for(const sz of[-1,1])p(C(M.t(sx*.18,.23,sz*.18),M.s(.03,.46,.03)),c);solid(x-.24,x+.24,z-.24,z+.24,.5+y0);seat(b,x,z,yaw,y0+.48,y0)};
 const roundTable=(b,x,z,r,h,top,leg,y0=0)=>{o(b,G.cyl16,C(M.t(x,y0+h-.02,z),M.s(r*2,.04,r*2)),top);o(b,G.cyl,C(M.t(x,y0+(h-.045)/2+.03,z),M.s(.06,h-.075,.06)),leg);/* Säule endet unter der Platte */o(b,G.cyl16,C(M.t(x,y0+.015,z),M.s(.42,.03,.42)),leg);solid(x-r*.75,x+r*.75,z-r*.75,z+r*.75,h+y0)};
 const plant=(b,x,z,s,potC)=>{const ph=.42*s;o(b,G.cyl48,C(M.t(x,ph/2,z),M.s(.42*s,ph,.42*s)),potC||"#c9bfae");o(b,G.cyl48,C(M.t(x,ph+.012,z),M.s(.46*s,.03,.46*s)),potC||"#c9bfae");o(b,G.cyl48,C(M.t(x,ph-.01,z),M.s(.39*s,.02,.39*s)),"#3a2a1c");
  const r=R(Math.round(x*31+z*7)+5),G1=["#2f5a2a","#3d7034","#2a4f25"];/* Zimmerpflanze: Stiele aus der Erde, je Stiel mehrere spitze Blätter entlang */
  for(let i=0;i<9;i++){const a=i/9*6.28+r()*.5,tilt=.18+r()*.38,len=(.55+r()*.5)*s,top=[x+Math.sin(tilt)*Math.cos(a)*len,ph+Math.cos(tilt)*len,z+Math.sin(tilt)*Math.sin(a)*len],base=[x+Math.cos(a)*.04*s,ph,z+Math.sin(a)*.04*s];
   o(b,G.cyl,segM(base,top,.008*s),"#4b6b2e");for(let k=0;k<3;k++){const t=.45+k*.27,p=[base[0]+(top[0]-base[0])*t,base[1]+(top[1]-base[1])*t,base[2]+(top[2]-base[2])*t],la=a+(k%2?.9:-.9)+r()*.4,dr=-.25-r()*.35,L=(.2+r()*.08)*s;
    o(b,G.sph,C(M.t(p[0]+Math.cos(la)*L*.45,p[1]+dr*-.05*s,p[2]+Math.sin(la)*L*.45),M.ry(-la),M.rz(dr),M.s(L,.012*s,L*.38)),G1[(i+k)%3])}
   o(b,G.sph,C(M.t(...top),M.ry(-a),M.rz(-.2),M.s(.2*s,.012*s,.08*s)),G1[i%3])}
  solid(x-.24*s,x+.24*s,z-.24*s,z+.24*s,1.2*s)};
 const W=(o)=>o;/* Platzhalter */
 const INTER=[],NPCS=[],STEPS=[],DYNS=[],MODS=[];
 const inB=(b,x,z,m=0)=>x>b.x0+m&&x<b.x1-m&&z>b.z0+m&&z<b.z1-m;
 /* Grundgerüst eines Hauses: Boden, 4 Wände (Front mit Öffnungen), Decke, Dach mit Brüstung */
 const shell=(b,o)=>{const{x0,x1,z0,z1,H,RT,T=.25,front,frontZ}=b,SF=b.SF;
  mat(b,x0+T*.5,x1-T*.5,0,SF,z0+T*.5,z1-T*.5,o.floor);COL.push([x0,x1,z0,z1,SF]);/* begehbarer Boden */
  if(front==="-x"||front==="+x"){/* Front zur Seitenstraße: Wände entlang z */const fx=front==="-x"?x0:x1,fd=front==="-x"?1:-1,bxx=front==="-x"?x1:x0;
   wall(b,"x",fx,fd,T,z0,z1,0,RT,o.holes||[],o.facade,o.inner);wall(b,"x",bxx,-fd,T,z0,z1,0,o.backH||H+.6,[],o.ext,o.inner);
   wall(b,"z",z0,1,T,x0+T,x1-T,0,o.sideH||H+.6,o.holesL||[],o.ext,o.inner);wall(b,"z",z1,-1,T,x0+T,x1-T,0,o.sideH||H+.6,o.holesR||[],o.ext,o.inner);
   mat(b,x0+T,x1-T,H-.03,H,z0+T,z1-T,o.ceil);mat(b,x0+T,x1-T,H,H+.35,z0+T,z1-T,o.roof||"#2b2c2f",1);b.RH=H+.35;b.fx=fx;b.fd=fd;return}
  const fz=front==="-z"?z0:z1,fd=front==="-z"?1:-1,bz=front==="-z"?z1:z0;
  wall(b,"z",fz,fd,T,x0,x1,0,RT,o.holes||[],o.facade,o.inner);
  wall(b,"z",bz,-fd,T,x0,x1,0,o.backH||H+.6,[],o.ext,o.inner);
  wall(b,"x",x0,1,T,z0+T,z1-T,0,o.sideH||H+.6,o.holesL||[],o.ext,o.inner);
  wall(b,"x",x1,-1,T,z0+T,z1-T,0,o.sideH||H+.6,o.holesR||[],o.ext,o.inner);
  /* Decke innen + Dach */mat(b,x0+T,x1-T,H-.03,H,z0+T,z1-T,o.ceil);mat(b,x0+T,x1-T,H,H+.35,z0+T,z1-T,o.roof||"#2b2c2f",1);
  b.RH=H+.35;b.fz=fz;b.fd=fd};
 // --- kleine Klänge (Web Audio, laufen über den normalen Ausgang; "Sounds off" schaltet sie mit ab) ---
 const SND=(()=>{let nb=null;const ok=()=>actx&&AOUT&&musicOn;const noiseB=()=>{if(!nb){nb=actx.createBuffer(1,actx.sampleRate,actx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return nb};
  const nz=(t,dur,g,type,f,q,a=.05)=>{const n=actx.createBufferSource(),fl=actx.createBiquadFilter(),e=actx.createGain();n.buffer=noiseB();n.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+a);e.gain.setValueAtTime(g,t+dur-.15);e.gain.linearRampToValueAtTime(0,t+dur);n.connect(fl);fl.connect(e);e.connect(AOUT);n.start(t);n.stop(t+dur+.05);return fl};
  return{grind(d){if(!ok())return;const t=actx.currentTime,f=nz(t,d,.16,"bandpass",900,2);f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(1300,t+d)},
   steam(d){if(!ok())return;nz(actx.currentTime,d,.07,"highpass",3500,.7,.1)},
   clink(){if(!ok())return;const t=actx.currentTime;for(const f of[2350,3720]){const o=actx.createOscillator(),e=actx.createGain();o.frequency.value=f;e.gain.setValueAtTime(.05,t);e.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(e);e.connect(AOUT);o.start(t);o.stop(t+.3)}},
   noise:nz,ok}})();

 /* Vintage-Plakat: vergilbtes Papier, verblasste Farben, Art-déco-Motiv, Körnung, Knicke */
 const vintage=(o)=>cvF(512,724,(x,w,h)=>{const r=R(o.seed||1);x.fillStyle=o.paper||"#e9dcbc";x.fillRect(0,0,w,h);
  x.fillStyle=o.bg;x.fillRect(26,26,w-52,h-52);const cx=w/2,cy=h*.42;
  if(o.motif==="sun"){for(let i=0;i<18;i++){x.save();x.translate(cx,cy);x.rotate(i/18*Math.PI*2);x.fillStyle=i%2?o.c1:o.c2;x.beginPath();x.moveTo(0,0);x.lineTo(-40,-330);x.lineTo(40,-330);x.fill();x.restore()}x.fillStyle=o.c3;x.beginPath();x.arc(cx,cy,92,0,7);x.fill()}
  if(o.motif==="sax"){x.fillStyle=o.c1;x.beginPath();x.arc(cx,cy,150,0,7);x.fill();x.strokeStyle=o.c3;x.lineWidth=26;x.lineCap="round";x.beginPath();x.moveTo(cx+20,cy-120);x.lineTo(cx+20,cy+60);x.quadraticCurveTo(cx+20,cy+120,cx-30,cy+110);x.lineTo(cx-70,cy+70);x.stroke();
   x.fillStyle=o.c3;x.beginPath();x.moveTo(cx-60,cy+60);x.lineTo(cx-120,cy+10);x.lineTo(cx-95,cy+95);x.fill();x.lineWidth=10;x.beginPath();x.moveTo(cx+20,cy-120);x.quadraticCurveTo(cx+10,cy-150,cx-30,cy-150);x.stroke()}
  if(o.motif==="keys"){for(let i=0;i<10;i++){x.fillStyle=o.c2;x.fillRect(60+i*39,cy-60,36,220);if([0,1,3,4,5,7,8].includes(i)){x.fillStyle=o.c3;x.fillRect(60+i*39+24,cy-60,26,130)}}}
  if(o.motif==="cup"){x.fillStyle=o.c1;x.beginPath();x.arc(cx,cy,165,0,7);x.fill();x.fillStyle=o.c2;x.beginPath();x.moveTo(cx-90,cy-30);x.lineTo(cx+90,cy-30);x.lineTo(cx+70,cy+90);x.quadraticCurveTo(cx,cy+115,cx-70,cy+90);x.fill();
   x.strokeStyle=o.c2;x.lineWidth=20;x.beginPath();x.arc(cx+95,cy+20,36,-1.2,1.4);x.stroke();x.fillStyle=o.c2;x.fillRect(cx-150,cy+105,300,16);x.strokeStyle=o.c3;x.lineWidth=8;for(const d of[-40,0,40]){x.beginPath();x.moveTo(cx+d,cy-50);x.bezierCurveTo(cx+d-25,cy-90,cx+d+25,cy-110,cx+d,cy-150);x.stroke()}}
  if(o.motif==="bean"){for(let i=0;i<7;i++){const a=i/7*Math.PI*2,px=cx+Math.cos(a)*110,py=cy+Math.sin(a)*110;x.save();x.translate(px,py);x.rotate(a);x.fillStyle=o.c2;x.beginPath();x.ellipse(0,0,46,30,0,0,7);x.fill();x.strokeStyle=o.bg;x.lineWidth=6;x.beginPath();x.moveTo(-36,0);x.quadraticCurveTo(0,10,36,0);x.stroke();x.restore()}x.fillStyle=o.c3;x.beginPath();x.arc(cx,cy,52,0,7);x.fill()}
  x.fillStyle=o.ink||"#f1e6c8";x.textAlign="center";x.textBaseline="alphabetic";x.font=o.f1||"italic 600 58px 'Cormorant Garamond', Georgia, serif";x.fillText(o.t1,cx,110);
  x.font=o.f2||"800 86px Inter, Arial";x.fillText(o.t2,cx,h*.78);x.font="600 26px Inter, Arial";x.fillText(o.t3,cx,h*.85);x.font="600 20px Inter, Arial";x.fillText(o.t4||"",cx,h-52);
  /* Alterung */for(let i=0;i<5000;i++){x.fillStyle=`rgba(${r()<.5?60:250},${r()<.5?40:235},${r()<.5?20:200},${r()*.07})`;x.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)}
  const g=x.createRadialGradient(cx,h/2,h*.2,cx,h/2,h*.75);g.addColorStop(0,"rgba(120,90,40,0)");g.addColorStop(1,"rgba(110,80,30,.35)");x.fillStyle=g;x.fillRect(0,0,w,h);
  x.strokeStyle="rgba(255,255,240,.18)";x.lineWidth=2;x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2+r()*8);x.moveTo(w/2,0);x.lineTo(w/2+r()*6,h);x.stroke()});
 const framed=(b,tex,x,y,z,ry,w,h)=>{const nx=Math.sin(ry),nz=Math.cos(ry);o(b,G.box,C(M.t(x,y,z),M.ry(ry),M.s(w+.08,h+.08,.03)),"#2a1d12");o(b,G.quad,C(M.t(x+nx*.018,y,z+nz*.018),M.ry(ry),M.s(w,h,1)),[1,1,1],{tex})};
