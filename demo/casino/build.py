s=open('/home/claude/flomado.-museum/public/index.html').read()
def R(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
la=s.index('// ===== Laden-Baustelle');lb=s.index('// ===== /Laden-Baustelle =====')+len('// ===== /Laden-Baustelle =====');s=s[:la]+s[lb:]  # Demo hat den fertigen Laden
a=s.index('// ===== Baustelle gegenüber');end_mark='for(const y of[.38,.55])add(G.cyl,C(M.t(cx,y,BZ),M.s(.33-y*.33,.06,.33-y*.33)),"#e9e9e6")}}'
b=s.index(end_mark)+len(end_mark)
s=s[:a]+'const CARBOX=[];'+open('casino.js').read().strip('\n')+s[b:]
R('gl.disable(gl.BLEND);gl.depthMask(true);for(const o of all)if(!o.tr)drawO(o);','gl.disable(gl.BLEND);gl.depthMask(true);for(const o of all)if(!o.tr)drawO(o);try{CASINO.draw(VPM,v.e,t)}catch(e){oops(e)}')
R('function update(dt){ltStep();','function update(dt){ltStep();CASINO.step(dt);')
R(' if(MED.on){medStep(dt);return}',' if(MED.on){medStep(dt);return}\n if(CASINO.seated()){CASINO.seatStep(dt);return}')
R(' if(P.y>gh(P.x,P.z)+1.2)near=-1;',' CASINO.near();if(P.y>floorAt(P.x,P.z,P.y)+1.2)near=-1;')
R('near===-6?"View":"View"','near===-6?"View":near===-7?"Sit":"View"')
R('else if(near>=0&&!modal){pe.hidden=false;pe.innerHTML=TOUCH?"":"<kbd>E</kbd>";pe.append(ALBUMS[near].title)}else pe.hidden=true;',
  'else if(near>=0&&!modal){pe.hidden=false;pe.innerHTML=TOUCH?"":"<kbd>E</kbd>";pe.append(ALBUMS[near].title)}else if(near===-7&&!modal){pe.hidden=false;pe.innerHTML=TOUCH?"":"<kbd>E</kbd>";pe.append(CASINO.label())}else pe.hidden=true;')
R('near===-4||near===-5||near===-6)&&!modal)}','near===-4||near===-5||near===-6||near===-7)&&!modal)}')
R('if(!modal&&near===-6){show("cntV");return}','if(!modal&&window.__cas&&window.__cas.key())return;if(!modal&&near===-6){show("cntV");return}')
R('$("eBtn").onclick=()=>{if(near===-6&&!driving)','$("eBtn").onclick=()=>{if(CASINO.key())return;if(near===-6&&!driving)')
R('function medStart(){if(MED.on||INTRO.on||driving||','function medStart(){if(MED.on||INTRO.on||driving||CASINO.seated()||')
R('function camera(){const MD=','function camera(){{const cs=CASINO.cam();if(cs)return cs}const MD=')
R('let hit=(inCella(q[0],q[2])&&q[1]>H-.7&&P.y<H)','let hit=CASINO.ceil(q)||(inCella(q[0],q[2])&&q[1]>H-.7&&P.y<H)')
R('function floorAt(x,z,y){','function floorAt(x,z,y){if(CASINO.inFoot(x,z)&&y>4.3)return CASINO.roofY(x,z);')
R('function ceilAt(x,z,y){','function ceilAt(x,z,y){if(CASINO.inFoot(x,z))return y<4.3?3.95:48;')
R('const fp=ex.fp||0,rc=ex.rc||0,md=ex.md||0;if("fp"in ex||"rc"in ex||"md"in ex){ex={...ex};delete ex.fp;delete ex.rc;delete ex.md}',
  'const fp=ex.fp||0,rc=ex.rc||0,md=ex.md||0,st=ex.st||0;if("fp"in ex||"rc"in ex||"md"in ex||"st"in ex){ex={...ex};delete ex.fp;delete ex.rc;delete ex.md;delete ex.st}')
R('const hA=hipA+(-1.45-hipA)*md,kn=knee+(2.45-knee)*md;','const hA0=hipA+(-1.45-hipA)*md,kn0=knee+(2.45-knee)*md,hA=hA0+(-1.52-hA0)*st,kn=kn0+(1.5-kn0)*st;')
R('M.rx((-sw*.55*(1-fp)+fp*(.38+Math.sin(t*2+s)*.05)-rc*1.15)*(1-md)-.5*md)','M.rx(((-sw*.55*(1-fp)+fp*(.38+Math.sin(t*2+s)*.05)-rc*1.15)*(1-md)-.5*md)*(1-st)-.55*st)')
R('M.rx((-.25-Math.max(0,sw)*.4)*(1-md)-1.05*md)','M.rx(((-.25-Math.max(0,sw)*.4)*(1-md)-1.05*md)*(1-st)-.8*st)')
R('fg=figure(D,C(M.t(P.x,P.y+bob,P.z),','fg=figure(D,C(M.t(P.x,P.y+bob-CASINO.drop(),P.z),')
R('ins?{in:1,fp:FP,rc:REACH,md:MED.k}:{fp:FP,rc:REACH,md:MED.k}','ins?{in:1,fp:FP,rc:REACH,md:MED.k,st:CASINO.sitK()}:{fp:FP,rc:REACH,md:MED.k,st:CASINO.sitK()}')
R('const r=.4;for(const cb of COL){const[x0,x1,z0,z1]=cb;if(P.y>(cb.length>4?cb[4]:2.2)-.3)continue;','const r=.4;for(const cb of COL){const[x0,x1,z0,z1]=cb;if(P.y>(cb.length>4?cb[4]:2.2)-.42)continue;/* Stufen bis 0,4 m begehbar */')
# looking up further while seated (first person)
R('cp=Math.min(1.05,Math.max(-.15,cp+e.movementY*.0022))','cp=Math.min(1.05,Math.max(window.__cpmin??-.15,cp+e.movementY*.0022))')
R('cp=Math.min(1.05,Math.max(-.15,cp+(e.clientY-ly)*.005))','cp=Math.min(1.05,Math.max(window.__cpmin??-.15,cp+(e.clientY-ly)*.005))')
# demo spawn: on the street in front of the casino
R('const P={x:0,z:26.8,y:0,yaw:Math.PI,ph:0}','const P={x:20,z:24.5,y:0,yaw:0,ph:0}')
R('let cy=0,cp=.04,','let cy=Math.PI,cp=.1,')
R('for(let x=9;x<=135;x+=18)for(const sx of[-1,1]){lamp(sx*x,19.1,0);lamp(sx*x,28.9,Math.PI)}','for(let x=9;x<=135;x+=18)for(const sx of[-1,1]){lamp(sx*x,19.1,0);if(sx*x!==27)lamp(sx*x,28.9,Math.PI)}/* Demo: keine Laterne vor dem Parkplatz */')
R('{const fl0=floorAt(P.x,P.z,P.y),ha=Math.max(0,1-(P.y-fl0)/2.2);if(ha>.02)D.push({g:G.quad,m:C(M.t(P.x,fl0+.03,P.z)','{const fl0=floorAt(P.x,P.z,P.y),ha=Math.max(0,1-(P.y-fl0)/2.2);if(ha>.02)D.push({g:G.quad,m:C(M.t(P.x,fl0+.05,P.z)')
R('const fl0=floorAt(x,z,y),ha=Math.max(0,1-(y-fl0)/2.2);if(ha>.02)D.push({g:G.quad,m:C(M.t(x,fl0+.03,z)','const fl0=floorAt(x,z,y),ha=Math.max(0,1-(y-fl0)/2.2);if(ha>.02)D.push({g:G.quad,m:C(M.t(x,fl0+.05,z)')
R('function camera(){{const cs=CASINO.cam();if(cs)return cs}const MD=driving?13:7,','function camera(){{const cs=CASINO.cam();if(cs)return cs}const MD=driving?13:CASINO.inFoot(P.x,P.z)?4.3:7,')
R('camD=want<camD?want:camD+(want-camD)*.08;','camD=want<camD-.9?want:want<camD?camD+(want-camD)*.45:camD+(want-camD)*.08;/* drinnen ruhiger, kein Springen */')
R('G.hx=cylT(.5,.5,6,true);','G.sphL=(()=>{const P=[],N=[],Uv=[],I=[],RS=6,SS=8;for(let i=0;i<=RS;i++)for(let j=0;j<=SS;j++){const t=i/RS*Math.PI,f=j/SS*Math.PI*2,x=Math.sin(t)*Math.cos(f),y=Math.cos(t),z=Math.sin(t)*Math.sin(f);P.push(x/2,y/2,z/2);N.push(x,y,z);Uv.push(0,0)}for(let i=0;i<RS;i++)for(let j=0;j<SS;j++){const a=i*(SS+1)+j,b=a+SS+1;I.push(a,b,a+1,b,b+1,a+1)}return mk(P,N,Uv,I)})();/* Demo: Low-Poly-Kugel für kleine Lichter */G.hx=cylT(.5,.5,6,true);')
R('add(G.sph,C(M.t(...p),M.s(.09,.105,.09))','add(G.sphL,C(M.t(...p),M.s(.09,.105,.09))')
R('add(G.sph,C(M.t(...q),M.s(.06,.075,.06))','add(G.sphL,C(M.t(...q),M.s(.06,.075,.06))')
R('add(G.sph,C(M.t(p[0],p[1]-.04,p[2]),M.s(.06,.075,.06))','add(G.sphL,C(M.t(p[0],p[1]-.04,p[2]),M.s(.06,.075,.06))')
a0=s.index('const IRON="#0c0e0d",lamp=');a1=s.index('for(let x=9;x<=135;x+=18)',a0)
s=s[:a0]+s[a0:a1].replace('o(G.sph,','o(G.sphL,').replace('add(G.sph,','add(G.sphL,')+s[a1:]
R(' else if(canFS&&!standalone){$("fs").hidden=false;$("fs").onclick=()=>isFS()?exitFS():goFS();/* kein automatischer Vollbildmodus beim Start: nur über den Fullscreen-Knopf */}',
 ''' /* Demo: Vollbild-Knopf immer sichtbar. Wo der Browser kein Vollbild erlaubt (Vorschau-Fenster, iPhone), gibt es einen Ausweg statt nichts */
 const fsFallback=()=>{let inFrame=false;try{inFrame=window.top!==window}catch(e){inFrame=true}
  if(inFrame){let w=null;try{w=window.open(location.href,"_blank")}catch(e){}toast(w?"opened in a new tab – press Fullscreen there":"fullscreen is blocked in this preview – open the page in its own tab",5000)}
  else toast(iPh?"iPhone: tap Share → Add to Home Screen to play in fullscreen":"fullscreen is not available in this browser",5000)};
 if(!standalone){$("fs").hidden=false;$("fs").onclick=()=>{if(isFS()){exitFS();return}
  if(!canFS||(document.fullscreenEnabled===false&&!document.webkitFullscreenEnabled)){fsFallback();return}
  try{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el,{navigationUI:"hide"});if(r&&r.catch)r.catch(()=>fsFallback());screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch(e){fsFallback()}}}''')
# --- Spiele: Figur (Anzug, Trinkarm, Handposition), Mehrspieler-Felder, Personal ---
R('const fp=ex.fp||0,rc=ex.rc||0,md=ex.md||0,st=ex.st||0;if("fp"in ex||"rc"in ex||"md"in ex||"st"in ex){ex={...ex};delete ex.fp;delete ex.rc;delete ex.md;delete ex.st}const part=(g,m)=>D.push({g,m,c:col,...ex});',
  'const fp=ex.fp||0,rc=ex.rc||0,md=ex.md||0,st=ex.st||0,dr=ex.dr||0,SU=ex.suit;if("fp"in ex||"rc"in ex||"md"in ex||"st"in ex||"dr"in ex||"suit"in ex){ex={...ex};delete ex.fp;delete ex.rc;delete ex.md;delete ex.st;delete ex.dr;delete ex.suit}const part=(g,m)=>D.push({g,m,c:SU?(g===G.foot?SU[2]:g===G.thigh||g===G.shin||g===G.hip?SU[1]:g===G.torso||g===G.uarm||g===G.farm?SU[0]:col):col,...ex});')
R('M.rz(s*(.1+.42*fp-.08*rc+.22*md))','M.rz(s*(.1+.42*fp-.08*rc+.22*md)+(s<0?.3*dr:0))')
R(')*(1-st)-.55*st)',')*(1-st)-.55*st+(s<0?-.75*dr:0))')
R(')*(1-st)-.8*st)',')*(1-st)-.8*st+(s<0?-1.5*dr:0))')
R('const arms=[];for(const s of[-1,1]){','const arms=[],fas=[];for(const s of[-1,1]){')
R('part(G.hand,C(fa,M.t(0,-.36,0)))}return{pel,ch,hd,arms}}','part(G.hand,C(fa,M.t(0,-.36,0)));fas.push(fa)}return{pel,ch,hd,arms,fas}}')
R('fp:FP,rc:REACH,md:MED.k,st:CASINO.sitK()}','fp:FP,rc:REACH,md:MED.k,st:CASINO.sitK(),dr:CASINO.game.drinkArmMe()}',2)
R('if(JET)jetpack(D,fg.ch,t,ins);capDraw(D,t,fg.hd,ins);','CASINO.game.setHand(fg.fas[0]);if(JET)jetpack(D,fg.ch,t,ins);capDraw(D,t,fg.hd,ins);')
R('const a=[P.x,P.y,P.z,P.yaw,P.moving?1:0,P.ph%(Math.PI*2),FP,MED.k,fl,me,REACH].map(','const a=[P.x,P.y,P.z,P.yaw,P.moving?1:0,P.ph%(Math.PI*2),FP,MED.k,fl,me,REACH].concat(CASINO.game.mpFields()).map(')
R('const fg=figure(D,C(M.t(x,y,z),M.ry(r[3]),','const cs=CASINO.game.peerPose(b);if(cs){ex.st=1;ex.dr=cs.dr}const fg=figure(D,C(M.t(x,y-(cs?cs.drop:0),z),M.ry(r[3]),')
R('if(f&1){const th0=thrust;','CASINO.game.peer(b,fg,p.tb);if(f&1){const th0=thrust;')
R('mpDraw(D,t);  if(driving)capDraw','CASINO.npc(D,t);mpDraw(D,t);  if(driving)capDraw')
R('cv.addEventListener("click",()=>{if(!modal&&!document.pointerLockElement){','cv.addEventListener("click",()=>{if(!modal&&!document.pointerLockElement&&!(window.__cas&&window.__cas.ui())){')
R('dr=ex.dr||0,SU=ex.suit;if("fp"in ex||"rc"in ex||"md"in ex||"st"in ex||"dr"in ex||"suit"in ex){ex={...ex};delete ex.fp;delete ex.rc;delete ex.md;delete ex.st;delete ex.dr;delete ex.suit}',
  'dr=ex.dr||0,SU=ex.suit,RR=ex.rr,LR=ex.lr;if("fp"in ex||"rc"in ex||"md"in ex||"st"in ex||"dr"in ex||"suit"in ex||"rr"in ex||"lr"in ex){ex={...ex};delete ex.fp;delete ex.rc;delete ex.md;delete ex.st;delete ex.dr;delete ex.suit;delete ex.rr;delete ex.lr}')
R('const arms=[],fas=[];for(const s of[-1,1]){','const arms=[],fas=[];for(const s of[-1,1]){const rcs=s<0?(RR!=null?RR:rc):(LR!=null?LR:rc);/* jeder Arm einzeln steuerbar */')
R('-.08*rc+.22*md)','-.08*rcs+.22*md)')
R('-rc*1.15)*(1-md)','-rcs*1.15)*(1-md)')
# --- zweiter fahrbarer Oldie 100 auf dem rechten Casino-Parkplatz (nur Demo) ---
R('const CAR={x:0,z:-58,h:Math.PI/2,vx:0,vz:0,yr:0,roll:0,rv:0,spin:0,st:0};','const CAR={x:0,z:-58,h:Math.PI/2,vx:0,vz:0,yr:0,roll:0,rv:0,spin:0,st:0};const CAR2={...CAR,x:19,z:33.45,h:0};/* zweites Auto: Zustände werden beim Einsteigen getauscht */const carSwap=()=>{for(const k in CAR){const t=CAR[k];CAR[k]=CAR2[k];CAR2[k]=t}};')
R(' for(const[x0,x1,z0,z1]of CARBOX){const cx=',' {const sa=Math.sin(CAR.h),ca=Math.cos(CAR.h),sb=Math.sin(CAR2.h),cb=Math.cos(CAR2.h);for(const a of[-1.7,0,1.7])for(const c of[-1.7,0,1.7]){const dx=CAR.x+sa*a-(CAR2.x+sb*c),dz=CAR.z+ca*a-(CAR2.z+cb*c),d=Math.hypot(dx,dz);if(d<1.9&&d>1e-4){const nx=dx/d,nz=dz/d;CAR.x+=nx*(1.9-d);CAR.z+=nz*(1.9-d);const vn=CAR.vx*nx+CAR.vz*nz;if(vn<0){CAR.vx-=1.3*vn*nx;CAR.vz-=1.3*vn*nz}}}}/* parkendes zweites Auto */\n for(const[x0,x1,z0,z1]of CARBOX){const cx=')
R('function carCol(){const dx=','function carCol(){carCol0();carSwap();carCol0();carSwap()}function carCol0(){const dx=')
R('if(Math.abs(fw)<3.3&&Math.abs(lt)<2.1&&Math.hypot(CAR.vx,CAR.vz)<3)near=-3}','if(Math.abs(fw)<3.3&&Math.abs(lt)<2.1&&Math.hypot(CAR.vx,CAR.vz)<3)near=-3;else if(!driving){const ex=P.x-CAR2.x,ez=P.z-CAR2.z,f2=ex*Math.sin(CAR2.h)+ez*Math.cos(CAR2.h),l2=-ex*Math.cos(CAR2.h)+ez*Math.sin(CAR2.h);if(Math.abs(f2)<3.3&&Math.abs(l2)<2.1&&Math.hypot(CAR2.vx,CAR2.vz)<3){carSwap();near=-3}}}')
R(' if(seeOut){const CB=C(M.t(CAR.x,0,CAR.z)',' for(let ci=0;ci<2;ci++){if(seeOut||ci){const CB=C(M.t(CAR.x,0,CAR.z)')
R('M.rx(-Math.PI/2),M.s(2.4,5.6,1)),c:[0,0,0],tex:blob,tr:1})}  D.push(','M.rx(-Math.PI/2),M.s(2.4,5.6,1)),c:[0,0,0],tex:blob,tr:1})}carSwap()}  D.push(')
R('P.moving=false;collide()}else{driving=true}};','P.moving=false;collide();if(!TOUCH&&!modal)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}/* nach dem Aussteigen Maus wieder weg */}else{driving=true}};')
# --- Laden: Kleidung an der Figur, Decke/Dach, Kamera ---
R('c:SU?(g===G.foot?SU[2]:g===G.thigh||g===G.shin||g===G.hip?SU[1]:g===G.torso||g===G.uarm||g===G.farm?SU[0]:col):col','c:SU?(g===G.foot?(SU[2]||col):g===G.thigh||g===G.shin||g===G.hip?(SU[1]||col):g===G.torso||g===G.uarm||g===G.farm?(SU[0]||col):col):col')
R('dr:CASINO.game.drinkArmMe()}','dr:CASINO.game.drinkArmMe(),suit:CASINO.game.outfit(ins)}',2)
R('CASINO.game.setHand(fg.fas[0]);','CASINO.game.setHand(fg.fas[0]);CASINO.game.logoMe(D,fg,ins);')
R('const cs=CASINO.game.peerPose(b);if(cs){ex.st=1;ex.dr=cs.dr}','const cs=CASINO.game.peerPose(b);if(cs){ex.st=1;ex.dr=cs.dr}ex.suit=CASINO.game.peerOutfit(b,ins);')
R('CASINO.game.peer(b,fg,p.tb);','CASINO.game.peer(b,fg,p.tb);CASINO.game.peerLogo(D,fg,b,ins);')
R('function floorAt(x,z,y){','function floorAt(x,z,y){if(CASINO.shopIn(x,z)&&y>3.3)return CASINO.shopRoof(x,z);')
R('function ceilAt(x,z,y){','function ceilAt(x,z,y){if(CASINO.shopIn(x,z))return y<3.3?3.15:48;')
R('MD=driving?13:CASINO.inFoot(P.x,P.z)?4.3:7,','MD=driving?13:CASINO.shopIn(P.x,P.z)?3.2:CASINO.inFoot(P.x,P.z)?4.3:7,')
R('c:SU?(g===G.foot?(SU[2]||col)','c:TK?TKm(SU?(g===G.foot?(SU[2]||col)')
R('g===G.torso||g===G.uarm||g===G.farm?(SU[0]||col):col):col','g===G.torso||g===G.uarm||g===G.farm?(SU[0]||col):col):col,TK):SU?(g===G.foot?(SU[2]||col):g===G.thigh||g===G.shin||g===G.hip?(SU[1]||col):g===G.torso||g===G.uarm||g===G.farm?(SU[0]||col):col):col')
R('function figure(D,R0,col,mv,ph,t,ex={}){','function figure(D,R0,col,mv,ph,t,ex={}){const TK=CASINO.tintAt(R0[12],R0[14],R0[13]),TKm=(c,k)=>[c[0]*k[0],c[1]*k[1],c[2]*k[2]];')
# Laden: Bilder direkt einbetten (lädt überall sicher) + weite Jeans über den Beinen
import base64
for f in['logo','sign','sign_deluxe','sign_getrich']:
    R('"shop/'+f+'.png"','"data:image/png;base64,'+base64.b64encode(open('/home/claude/demo/pub/shop/'+f+'.png','rb').read()).decode()+'"')
R('const part=(g,m)=>D.push({g,m,c:','const part=(g,m)=>D.push({g,m:SU&&SU[3]&&(g===G.thigh||g===G.shin||g===G.hip)?M.mul(m,g===G.hip?M.s(1.15,1.05,1.15):M.s(1.32,1.0,1.32)):m,c:')
R('const part=(g,m)=>D.push({g,m:SU&&SU[3]','const part=(g,m)=>{if(g===G.foot&&SU&&SU[4]){CASINO.shoe(D,m,SU[4],TK,ex);return}return D.push({g,m:SU&&SU[3]')
R('g===G.torso||g===G.uarm||g===G.farm?(SU[0]||col):col):col,...ex});\n const pel=','g===G.torso||g===G.uarm||g===G.farm?(SU[0]||col):col):col,...ex})};\n const pel=')
R('g===G.torso||g===G.uarm||g===G.farm?(SU[0]||col):col):col,TK)','g===G.torso||g===G.uarm||g===G.farm&&SU.length<4?(SU[0]||col):col):col,TK)')
R('g===G.torso||g===G.uarm||g===G.farm?(SU[0]||col):col):col,...ex})};','g===G.torso||g===G.uarm||g===G.farm&&SU.length<4?(SU[0]||col):col):col,...ex})};/* T-Shirt: Unterarm bleibt frei */')
# --- Jobs: Laternen schaltbar, Alben zählen ---
R('return{add(p,c,s,ph,sp){L.push([p,c,s,ph||0,sp||0])},','return{add(p,c,s,ph,sp){L.push([p,c,s,ph||0,sp||0]);return L.length-1},scale(i,k){const q=L[i];if(!q)return;q[5]=k;if(ba){gl.bindBuffer(gl.ARRAY_BUFFER,ba);gl.bufferSubData(gl.ARRAY_BUFFER,i*16,new Float32Array([...q[1],q[2]*k]))}},')
R('ba=mk2(L.flatMap(q=>[...q[1],q[2]]));','ba=mk2(L.flatMap(q=>[...q[1],q[2]*(q[5]??1)]));')
R('{const IRON="#0c0e0d",lamp=(x,z,rot)=>{','const STREETL=[];/* Straßenlaternen: Lichtpunkte je Laterne (für den Job "fix lights") */\n{const IRON="#0c0e0d",lamp=(x,z,rot)=>{')
R('LIGHTS.add([x,3.92,z],[1,.78,.46],2.4);LIGHTS.add([x,3.75,z],[1,.95,.8],.5);','STREETL.push({x,z,rot,li:[LIGHTS.add([x,3.92,z],[1,.78,.46],2.4),LIGHTS.add([x,3.75,z],[1,.95,.8],.5)]});')
R('openAlbum(near)','(CASINO.game.albumSeen(near),openAlbum(near))',2)
R('<title>flomado. museum</title>','<title>flomado. museum – casino demo</title>')
open('site/index.html','w').write(s)
t=s;a='requestAnimationFrame(frame);\n';i=t.index(a)+len(a)
t=t[:i]+'window.__museum={P,CAR,get near(){return near},set:(x,z,c)=>{P.x=x;P.z=z;cy=c},set cpv(v){cp=v},get cpv(){return cp},set cyv(v){cy=v},get oopsN(){return oopsN},keys,CAS:CASINO};\n'+t[i:]
open('site/test.html','w').write(t)
print('built')
