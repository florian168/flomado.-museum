# Baut die Hinterstraße aus einem Grund-Stand des Spiels + src/*.js
#   python3 demo/backstreet/build.py                      -> demo/backstreet/index.html (Demo: 50.000 $ Startguthaben, Test-Hook, Demo-Titel)
#   BASE=/tmp/base.html python3 demo/backstreet/build.py --live  -> public/index.html (live, ohne Demo-Extras)
# Seit 14.12.2026 ist die Hinterstraße live; der Grund-Stand dafür war public/index.html aus Commit 1a33c3c:
#   git show 1a33c3c:public/index.html > /tmp/base.html
import glob, os, sys
LIVE = '--live' in sys.argv
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
s = open(os.environ.get('BASE') or os.path.join(ROOT, 'public/index.html')).read()
def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90])
    s = s.replace(a, b)
# src/*.demo.js (z. B. NPC-Verkehr) nur in der Demo, nie im Live-Build
mod = ''.join(open(f).read() for f in sorted(glob.glob(os.path.join(HERE, 'src', '*.js'))) if not (LIVE and f.endswith('.demo.js')))
fam = open(os.path.join(HERE, 'famgen.js')).read() if os.path.exists(os.path.join(HERE, 'famgen.js')) else ''
# Generator der Seven-Familie als eigenes Script vor dem Spiel
if fam:
    R('<script>/* Seven sedan generator */', '<script>' + fam + '</script>\n<script>/* Seven sedan generator */')
R('window.__cas=api;return api})(COL,CAM,LIGHTS,CARBOX);', 'window.__cas=api;return api})(COL,CAM,LIGHTS,CARBOX);\n' + mod + '\n')
R('resetPeers:()=>{peerBJ=null}}})();', 'resetPeers:()=>{peerBJ=null},bal:()=>bal,addBal:d=>setBal(bal+d)}})();')
R('function update(dt){ltStep();CASINO.step(dt);', 'function update(dt){ltStep();CASINO.step(dt);BACK.step(dt);')
R('if(CASINO.seated()){CASINO.seatStep(dt);return}', 'if(CASINO.seated()){CASINO.seatStep(dt);return}\n  if(BACK.busy()){BACK.busyStep(dt);return}')
R('const sp=3.1;', 'const sp=3.1*BACK.speed();')
R('ambSet(inCella(P.x,P.z)||(', 'ambSet(BACK.amb(P.x,P.z,P.y)||inCella(P.x,P.z)||(')
R('CASINO.near();if(near===-1', 'BACK.near();CASINO.near();if(near===-1')
R('near===-7?"Sit":"View"', 'near===-7?"Sit":near===-9?BACK.btn():"View"')
R('else if(near===-7&&!modal){pe.hidden=false;pe.innerHTML=TOUCH||CASINO.takenNow()?"":"<kbd>E</kbd>";pe.append(CASINO.label())}',
  'else if(near===-7&&!modal){pe.hidden=false;pe.innerHTML=TOUCH||CASINO.takenNow()?"":"<kbd>E</kbd>";pe.append(CASINO.label())}else if(near===-9&&!modal){pe.hidden=false;pe.innerHTML=TOUCH?"":"<kbd>E</kbd>";pe.append(BACK.label())}')
R('near===-7||near===-8)&&!modal)||CASINO.takenNow()}', 'near===-7||near===-8||near===-9)&&!modal)||CASINO.takenNow()}')
R('if(!modal&&window.__cas&&window.__cas.key())return;', 'if(!modal&&window.__back&&window.__back.key())return;if(!modal&&window.__cas&&window.__cas.key())return;')
R('$("eBtn").onclick=()=>{if(CASINO.key())return;', '$("eBtn").onclick=()=>{if(BACK.key()||CASINO.key())return;')
R('function camera(){{const cs=CASINO.cam();if(cs)return cs}', 'function camera(){{const cs=CASINO.cam();if(cs)return cs}{const bs=BACK.cam();if(bs)return bs}')
R('CASINO.shopIn(P.x,P.z)?3.2:', 'BACK.camMD(P.x,P.z)?BACK.camMD(P.x,P.z):CASINO.shopIn(P.x,P.z)?3.2:')
R('let hit=CASINO.ceil(q)||', 'let hit=BACK.camCeil(q)||CASINO.ceil(q)||')
R('function floorAt(x,z,y){', 'function floorAt(x,z,y){{const r=BACK.floor(x,z,y);if(r!==null)return r}')
R('function ceilAt(x,z,y){', 'function ceilAt(x,z,y){{const r=BACK.ceil(x,z,y);if(r!==null)return r}')
R('dr:CASINO.game.drinkArmMe()', 'dr:Math.max(CASINO.game.drinkArmMe(),BACK.drinkArm())', 2)
R('st:CASINO.sitK()', 'st:Math.max(CASINO.sitK(),BACK.sitK())', 2)
R('P.y+bob-CASINO.drop()', 'P.y+bob-CASINO.drop()-BACK.drop()')
R('rc:REACH,md:MED.k,st', 'rc:Math.max(REACH,BACK.reach()),md:MED.k,st', 2)
R('CASINO.game.setHand(fg.fas[0]);', 'CASINO.game.setHand(fg.fas[0]);BACK.setHand(fg.fas[0]);')
R('CASINO.npc(D,t);', 'CASINO.npc(D,t);BACK.npc(D,t);')
R('try{CASINO.draw(VPM,v.e,t)}catch(e){oops(e)}', 'try{CASINO.draw(VPM,v.e,t)}catch(e){oops(e)}try{BACK.draw(VPM,v.e,t)}catch(e){oops(e)}')
R('o.dl=(CASINO.litAt&&CASINO.litAt(m[12],m[14],m[13]))||DLOUT', 'o.dl=BACK.litAt(m[12],m[14],m[13])||(CASINO.litAt&&CASINO.litAt(m[12],m[14],m[13]))||DLOUT')
R('!(window.__cas&&window.__cas.ui())', '!(window.__cas&&window.__cas.ui())&&!(window.__back&&window.__back.ui())')
R('function medStart(){if(MED.on||INTRO.on||driving||', 'function medStart(){if(MED.on||INTRO.on||driving||BACK.busy()||')
# Laternen auch an der Hinterstraße (beide Seiten)
R('lamp(sx*xx,19.1,0);lamp(sx*xx,28.9,Math.PI)}', 'lamp(sx*xx,19.1,0);lamp(sx*xx,28.9,Math.PI)}for(const x of[-27,-9,9,27]){lamp(x,60.1,0);lamp(x,69.9,Math.PI)}/* Hinterstraße */')
if not LIVE: R('<title>flomado. museum – casino demo</title>', '<title>flomado. museum – backstreet demo</title>\n<meta name="claude:search" content="A walkable 3D museum game in the browser with a new back street: a coffee bar whose coffee gives a speed boost, a jazz bar with a playable grand piano, a record shop with a listening station and a car showroom selling five retro 80s cars. Night-time city scene, played with keyboard and mouse or touch.">')

# Gekaufte Familienautos: eigenes Auto (ci===0) mit anderem Modell zeichnen, Seven-Tuning/Farben gelten dann nicht
a = s.index('for(let ci=0;ci<2;ci++){'); b = s.index('carSwap()}', a)
seg = s[a:b]
for x, y in [('for(const q of DCAR){if(far&&q.lod)continue;', 'for(const q of (ci===0&&window.__famD?window.__famD.body:DCAR)){if(far&&q.lod)continue;'),
             ('if(!far)for(const q of DSW)', 'if(!far)for(const q of (ci===0&&window.__famD?window.__famD.sw:DSW))'),
             ('for(const q of DWH){const[wx,wz]=q.wh,piv=[wx,.31,wz];', 'for(const q of (ci===0&&window.__famD?window.__famD.wh:DWH)){const[wx,wz]=q.wh,piv=[wx,q.wy||.31,wz];'),
             ('CASINO.car.draw(D,CW)', '(ci===0&&window.__famD)||CASINO.car.draw(D,CW)'),
             ('if(act)sedGlow(D,CW,CB);', 'if(act&&!window.__famD)sedGlow(D,CW,CB);')]:
    assert seg.count(x) == 1, x
    seg = seg.replace(x, y)
s = s[:a] + seg + s[b:]
R('cap:()=>boosting()?200:100+(cHas("chip")?50:0)', 'cap:()=>window.__fam?window.__fam.top:boosting()?200:100+(cHas("chip")?50:0)')
R('boost:boosting,drift:drifting,col:()=>CS.col>=0?hex(CCOL[CS.col][1]):null', 'boost:()=>!window.__fam&&boosting(),drift:()=>!window.__fam&&drifting(),col:()=>window.__fam?null:CS.col>=0?hex(CCOL[CS.col][1]):null')
R('*thr*(boost?1.8:1)', '*thr*(boost?1.8:1)*(window.__fam?window.__fam.acc:1)')
R('<style>\nbody.drv .hud', '<style>\nbody.bkUI .help,body.bkUI #joy{display:none!important}\nbody.drv .hud')
R('figure(tmp,C(M.t(.37,.5-.98*.68,-.12),M.s(.68,.68,.68)),[1.1,1.1,1.1],0,0,t,{st:1,dv:1,nh:', 'figure(tmp,window.__famD&&window.__famD.drv?window.__famD.drv:C(M.t(.37,.5-.98*.68,-.12),M.s(.68,.68,.68)),[1.1,1.1,1.1],0,0,t,{st:1,dv:1,nh:', 1)
# Scheinwerfer-Licht des eigenen Autos: bei Familien-/Slop-Autos an den echten Lampen (1 oder 2), nicht an den Seven-Positionen
R('gl.uniform3fv(U.uHP,[...W(.465,.625,2.42),...W(-.465,.625,2.42)]);', 'const HLP=window.__famD&&window.__famD.hlp?(window.__famD.hlp.length?[...W(...window.__famD.hlp[0]),...(window.__famD.hlp[1]?W(...window.__famD.hlp[1]):[0,-999,0])]:[0,-999,0,0,-999,0]):[...W(.465,.625,2.42),...W(-.465,.625,2.42)];gl.uniform3fv(U.uHP,HLP);', 1)
R('window.__HL=[[...W(.465,.625,2.42),...W(-.465,.625,2.42)],', 'window.__HL=[HLP,', 1)
R('cam===1?W(.37,1.17,-.22)', 'cam===1?(window.__famD&&window.__famD.eye?W(...window.__famD.eye):W(.37,1.17,-.22))', 1)
R('CASINO.game.logoMe(D,fg,ins);', 'CASINO.game.logoMe(D,fg,ins);BACK.hair(D,fg.hd,ins);', 1)
R('else{const hd=M.mul(CW,fg.hd);capDraw(D,t,hd,false);', 'else{const hd=M.mul(CW,fg.hd);capDraw(D,t,hd,false);BACK.hair(D,hd,false);', 1)
R('pe.append("drive the Seven")', 'pe.append(window.__fam?"drive "+window.__fam.name:"drive the Seven")')
# Touch-Joystick: geht der Finger verloren (Abbruch durch den Browser, Ruckler), greift der Joystick ihn wieder, solange er auf dem Joystick liegt
R('addEventListener("pointermove",e=>{if(e.pointerId===jid&&e.target!==jb)mv(e)},true);',
  'addEventListener("pointermove",e=>{if(jid===null&&e.pointerType!=="mouse"&&(e.buttons||e.pressure>0)){const r=jb.getBoundingClientRect();if(e.clientX>r.left-24&&e.clientX<r.right+24&&e.clientY>r.top-24&&e.clientY<r.bottom+24)jid=e.pointerId}if(e.pointerId===jid&&e.target!==jb)mv(e)},true);'
  # Ersatz über Touch-Ereignisse, falls der Browser die Pointer-Ereignisse abgebrochen hat
  '{let tid=null;const tpos=t=>{const r=jb.getBoundingClientRect();let x=(t.clientX-r.left-r.width/2)/(r.width/2),y=(t.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jx=x;jy=y;kn.style.transform=`translate(${x*36}px,${y*36}px)`};'
  'addEventListener("touchmove",e=>{if(jid!==null){tid=null;return}const r=jb.getBoundingClientRect();let t=null;for(const q of e.touches){if(q.identifier===tid||(tid===null&&q.clientX>r.left-24&&q.clientX<r.right+24&&q.clientY>r.top-24&&q.clientY<r.bottom+24)){t=q;break}}if(!t){tid=null;return}tid=t.identifier;if(!modal)tpos(t)},{capture:true,passive:true});'
  'addEventListener("touchend",e=>{if(tid!==null&&![...e.touches].some(q=>q.identifier===tid)){tid=null;if(jid===null){jx=jy=0;kn.style.transform=""}}},true)}')
# Demo: Guthaben bei jedem Laden mindestens 50.000 $
if not LIVE: R('let bal=500;try{', 'let bal=500;try{const v0=+localStorage.getItem("flomado_bal");if(!(v0>=50000))localStorage.setItem("flomado_bal","50000")}catch(e){bal=50000}try{')
R('<div class="help">WASD move · mouse look · E view album · Esc free cursor</div>', '<div class="help">WASD move · mouse look · E interact · M map · Esc free cursor</div>')
# Album/Liste schließen: Maus sofort wieder einfangen (kein sichtbarer Zeiger im Spiel)
R('fromList=false;show(started?null:"intro");cv.focus()};', 'fromList=false;show(started?null:"intro");cv.focus();if(started&&!matchMedia("(pointer:coarse)").matches)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}};')
# Test-Hook (nur Demo)
if not LIVE: R('requestAnimationFrame(frame);\n', 'requestAnimationFrame(frame);\nwindow.__t={P,cam:(a,b,d)=>{cy=a;cp=b;if(d)camD=d},go:()=>{$("enterOff").click()},near:()=>near,back:BACK,cas:CASINO,car:CAR,drive:v=>{driving=v}};\n')
if LIVE:
    s = s.replace('demo_audio/leaves_turn_brown.mp3', 'audio/leaves_turn_brown.mp3')
open(os.path.join(ROOT, 'public/index.html') if LIVE else os.path.join(HERE, 'index.html'), 'w').write(s)
print('ok', len(s))
