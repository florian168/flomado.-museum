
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
  .casUI .st{background:rgba(10,11,14,.82);color:#fff;padding:8px 16px;border-radius:999px;font-size:14px;letter-spacing:.02em;text-align:center;white-space:nowrap}
  .casUI .chip{width:46px;height:46px;min-height:46px;padding:0;justify-content:center;border-radius:50%;font:700 13px Inter,sans-serif;color:#fff;border:3px dashed rgba(255,255,255,.8);box-shadow:0 2px 8px rgba(0,0,0,.35)}
  .casUI .chip.on{outline:3px solid #fff;outline-offset:2px}
  .rlB{display:grid;grid-template-columns:repeat(14,1fr);gap:2px;background:#0f4a2e;padding:6px;border-radius:12px;border:2px solid #c9a14a;width:min(620px,94vw)}
  .rlB div{color:#fff;font:600 12px Inter,sans-serif;text-align:center;padding:6px 0;border-radius:4px;cursor:pointer;position:relative;user-select:none;-webkit-user-select:none;border:1px solid rgba(233,226,201,.35)}
  .rlB div[data-b]::after{content:attr(data-b);position:absolute;right:-2px;top:-7px;background:#fff;color:#111;border-radius:99px;font-size:9px;padding:0 4px;line-height:14px}
  @media(max-height:460px){.rlB div{padding:3px 0;font-size:10px}.casUI{gap:5px}.casUI .chip{width:38px;height:38px;min-height:38px;font-size:11px}.casUI button{min-height:36px;padding:7px 13px;font-size:13px}.casUI .st{padding:6px 12px;font-size:12px}}`;document.head.append(css);
  const balEl=document.createElement("div");balEl.className="balTxt";document.body.append(balEl);
  const setBal=v=>{bal=Math.max(0,Math.round(v));balEl.textContent="balance: "+bal.toLocaleString("en")+" $";try{localStorage.setItem("flomado_bal",String(bal))}catch(e){}};setBal(bal);
  const ui=document.createElement("div");ui.className="casUI";ui.hidden=true;document.body.append(ui);
  const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
  const btn=(txt,fn,cls)=>{const b=el("button",cls||"ghost",txt);b.tabIndex=-1;b.onmousedown=e=>e.preventDefault();b.onclick=e=>{e.stopPropagation();fn();b.blur()};return b};
  const CHIPS=[[5,"#c81e1e"],[10,"#1e4ec8"],[25,"#1f8a3a"],[50,"#e07a10"],[100,"#151515"]];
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
   BJ.vis.push({c,who,i:who==="d"?BJ.dealer.length-1:BJ.hands[who].length-1,t0:now(),from:shoe(),down:!!down,fl:-9});BJ.pulse=now();return c};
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
  const settle=()=>{let back=0;const dv=cval(BJ.dealer),dn=BJ.dealer.length===2&&dv===21,res=[];
   BJ.hands.forEach((h,i)=>{const pv=cval(h),b=BJ.bets[i],nat=BJ.hands.length===1&&h.length===2&&pv===21;
    if(pv>21)res.push("bust");else if(nat&&!dn){back+=b*2.5;res.push("blackjack!")}else if(dn&&!nat)res.push("dealer blackjack");else if(dv>21||pv>dv){back+=b*2;res.push("win")}else if(pv===dv){back+=b;res.push("push")}else res.push("lose")});
   setBal(bal+back);const net=back-BJ.bets.reduce((a,b)=>a+b,0);BJ.msg=res.join(" · ")+(net>0?" · +"+net+" $":net<0?" · "+net+" $":"");BJ.phase="done";BJ.doneT=now();
   sched(3.6,()=>{BJ.vis=[];BJ.hands=[];BJ.dealer=[];if(BJ.seat)BJ.phase="bet";else BJ.phase="idle"})};
  // ====================== ROULETTE ======================
  const RLEN=40,TB=24,TL=33,ORDR=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],REDS=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
  const RL={seat:null,chip:10,bets:new Map(),round:-1,paid:-1,msg:""};
  const tS=()=>ltT()/1000,rnd=n=>{let h=Math.imul((n|0)^0x9e3779b9,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;return(h>>>0)%37};
  const ET=10*(1-Math.exp(-(RLEN-TB)/4));
  const rState=()=>{const t=tS(),n=Math.floor(t/RLEN),u=t-n*RLEN;return{t,n,u}};
  const rotor=()=>{const{t,n,u}=rState();const e=u<TB?0:10*(1-Math.exp(-(u-TB)/4));return((.5*(t%(4*Math.PI*1e3))+((n%1e4)*ET)+e)%(Math.PI*2))};
  const pocketA=num=>{const i=ORDR.indexOf(num);return(i+.5)/37*Math.PI*2+Math.PI};
  const ballPos=()=>{const{n,u}=rState(),th=rotor();let phi,r,h;
   if(u<TB){phi=pocketA(rnd(n-1))-th;r=.262;h=.1}
   else if(u<TL){const k=TL-u;phi=pocketA(rnd(n))-th-1.25*k*k;r=k>1.6?.372:.262+(.11)*(k/1.6);h=k>1.6?.165:.1+.065*(k/1.6)+Math.abs(Math.sin(k*9))*.012*(k/1.6)}
   else{phi=pocketA(rnd(n))-th;r=.262;h=.1}return[RW.x+Math.cos(phi)*r,RW.y+h,RW.z+Math.sin(phi)*r]};
  const SPOTS=(()=>{const x0=112,y0=300,cw=96,ch=48,o=[];for(let n=0;n<=36;n++)o.push(n===0?[x0+144,y0-31]:[x0+((n-1)%3)*cw+48,y0+Math.floor((n-1)/3)*ch+24]);
   for(let d=0;d<3;d++)o.push([x0-37,y0+d*192+96]);for(let j=0;j<6;j++)o.push([452,y0+j*96+48]);for(let c=0;c<3;c++)o.push([x0+c*96+48,y0+576+24]);return o})();
  const spotW=sp=>{const[px,py]=SPOTS[sp],u=px/512,v=1-py/1024;return[RLT.x-(u-.5)*1.18,FY+.887,RLT.z-.3+(v-.5)*1.9]};
  const wins=(sp,r)=>{if(sp<=36)return r===sp?36:0;if(r===0)return 0;if(sp<=39)return Math.floor((r-1)/12)===sp-37?3:0;if(sp>=46)return(r-1)%3===sp-46?3:0;
   const red=REDS.includes(r);return[r<=18,r%2===0,red,!red,r%2===1,r>=19][sp-40]?2:0};
  const rTotal=()=>[...RL.bets.values()].reduce((a,b)=>a+b,0);
  const rPlace=sp=>{const{u}=rState();if(!RL.seat||u>=TB)return;const c=RL.chip;if(rTotal()+c>100){RL.msg="max 100 $ per spin";return}if(bal<c){RL.msg="not enough balance";return}setBal(bal-c);RL.bets.set(sp,(RL.bets.get(sp)||0)+c);RL.msg=""};
  const rClear=()=>{const{u}=rState();if(u>=TB)return;setBal(bal+rTotal());RL.bets.clear()};
  // ====================== BAR ======================
  const DRINKS={1:["beer",100],2:["wine",250],3:["shot",50]},DL=4.6;
  const DK={type:0,t0:0};
  const buy=k=>{if(DK.type||!barSeat())return;const[,p]=DRINKS[k];if(bal<p){toast("not enough balance",2500);return}setBal(bal-p);DK.type=k;DK.t0=now()};
  const barSeat=()=>{const s=CUR();return s&&s.tid==="bar"?s:null};
  /* Ablauf: erscheint (0–.5) · zum Mund (.5–1.3) · trinken (1.3–3.1) · abstellen (3.1–3.9) · verschwindet (3.9–4.6) */
  const drinkArm=t=>t<.5||t>3.9?0:t<1.3?ease((t-.5)/.8):t<3.1?1:1-ease((t-3.1)/.8);
  const glassAt=(seat,t,hand,type,out)=>{if(t<0||t>DL)return;const cx=BART.x,cz=BART.z,ang=Math.atan2(seat.z-cz,seat.x-cx),cp=[cx+Math.cos(ang)*5.55,FY+1.08,cz+Math.sin(ang)*5.55],a=drinkArm(t),
    sc=t<.5?ease(t/.5):t>3.9?1-ease((t-3.9)/.7):1,lev=t<1.3?1:t<3.1?1-(t-1.3)/1.8:0,tilt=t>1.3&&t<3.1?.35+.55*Math.sin(Math.PI*(t-1.3)/1.8):0;
   const hp=hand?[hand[0],hand[1]-.05,hand[2]]:cp,p=[cp[0]+(hp[0]-cp[0])*a,cp[1]+(hp[1]-cp[1])*a,cp[2]+(hp[2]-cp[2])*a];
   const W=C(M.t(...p),M.ry(seat.yaw),M.rx(-tilt),M.s(sc,sc,sc)),G1={g:G.cyl,c:[.85,.9,.95],tr:1,a:.32};
   if(type===1){out.push([G1,C(W,M.t(0,.075,0),M.s(.085,.15,.085))]);if(lev>.02){out.push([{g:G.cyl,c:[.86,.55,.12]},C(W,M.t(0,.006+.055*lev,0),M.s(.077,.11*lev,.077))]);out.push([{g:G.cyl,c:[.97,.95,.88]},C(W,M.t(0,.006+.11*lev+.01,0),M.s(.078,.02,.078))])}}
   else if(type===2){out.push([G1,C(W,M.t(0,.003,0),M.s(.07,.006,.07))]);out.push([G1,C(W,M.t(0,.05,0),M.s(.012,.09,.012))]);out.push([G1,C(W,M.t(0,.13,0),M.s(.085,.1,.085))]);
    if(lev>.02)out.push([{g:G.sph,c:[.45,.04,.08]},C(W,M.t(0,.112,0),M.s(.07,.055*lev+.005,.07))])}
   else{out.push([G1,C(W,M.t(0,.025,0),M.s(.046,.05,.046))]);if(lev>.02)out.push([{g:G.cyl,c:[.78,.45,.1]},C(W,M.t(0,.004+.017*lev,0),M.s(.04,.034*lev,.04))])}};
  // ====================== Sitz & Oberfläche ======================
  const CUR=()=>ST.i>=0?SEATS[ST.i]:null;
  const build=m=>{ui.innerHTML="";mode=m;sig="";if(!m){ui.hidden=true;return}ui.hidden=false;UI.st=el("div","st");ui.append(UI.st);
   if(m==="bar"){const r=el("div","row");[[1,"🍺 Beer · 100 $"],[2,"🍷 Wine · 250 $"],[3,"🥃 Shot · 50 $"]].forEach(([k,t])=>{const b=btn(t,()=>buy(k));b.dataset.k=k;r.append(b)});ui.append(r);UI.row=r}
   if(m==="bj"){UI.chips=el("div","row");CHIPS.forEach(([v,c])=>{const b=btn(String(v),()=>{if(BJ.phase==="bet"){BJ.bet=Math.min(100,(BJ.bet||0)+v)}},"ghost chip");b.style.background=c;UI.chips.append(b)});
    UI.chips.append(btn("Clear",()=>{if(BJ.phase==="bet")BJ.bet=0}));UI.deal=btn("Deal",deal);UI.chips.append(UI.deal);
    UI.act=el("div","row");UI.hit=btn("Hit",hit);UI.stand=btn("Stand",stand);UI.dbl=btn("Double",dbl);UI.split=btn("Split",split);UI.act.append(UI.hit,UI.stand,UI.dbl,UI.split);ui.append(UI.act,UI.chips)}
   if(m==="rl"){const B=el("div","rlB");UI.cells=[];const cell=(sp,txt,col,cs,rs,bg)=>{const d=el("div","",txt);d.style.gridColumn=col+(cs?" / span "+cs:"");if(rs)d.style.gridRow=rs;if(bg)d.style.background=bg;d.onclick=e=>{e.stopPropagation();rPlace(sp)};UI.cells[sp]=d;B.append(d)};
    cell(0,"0",1,1,"1 / span 3","#1c7a3e");for(let j=0;j<12;j++)for(let r=0;r<3;r++){const n=3*j+3-r;cell(n,String(n),j+2,1,String(r+1),REDS.includes(n)?"#b3161c":"#111")}
    for(let r=0;r<3;r++)cell(48-r,"2:1",14,1,String(r+1));["1st 12","2nd 12","3rd 12"].forEach((t,d)=>cell(37+d,t,2+d*4,4,"4"));["1-18","EVEN","RED","BLACK","ODD","19-36"].forEach((t,j)=>cell(40+j,t,2+j*2,2,"5",j===2?"#b3161c":j===3?"#111":""));
    UI.chips=el("div","row");CHIPS.forEach(([v,c])=>{const b=btn(String(v),()=>{RL.chip=v},"ghost chip");b.style.background=c;b.dataset.v=v;UI.chips.append(b)});UI.chips.append(btn("Clear",rClear));ui.append(B,UI.chips)}};
  const refresh=()=>{const s=CUR(),m=s?(s.tid==="bar"?"bar":s.tid==="blackjack"?"bj":s.tid==="roulette"?"rl":""):"";if(m!==mode)build(m);if(!m)return;
   if(m==="bar"){const busy=!!DK.type;UI.st.textContent=busy?["","enjoy your beer","enjoy your wine","cheers!"][DK.type]:"what can I get you?";for(const b of UI.row.children){const p=DRINKS[b.dataset.k][1];b.disabled=busy||bal<p}}
   if(m==="bj"){const P=BJ.phase,betting=P==="bet",play=P==="player";UI.chips.hidden=!betting;UI.act.hidden=betting;UI.deal.textContent="Deal · "+Math.min(BJ.bet,100)+" $";UI.deal.disabled=BJ.bet<5||bal<Math.min(BJ.bet,100);
    UI.hit.disabled=UI.stand.disabled=!play;UI.dbl.disabled=!canDouble();UI.split.disabled=!canSplit();
    const dv=BJ.dealer.length?(BJ.holeUp?cval(BJ.dealer):cval(BJ.dealer.slice(0,1))):0;
    UI.st.textContent=betting?(BJ.msg||"place your bet · max 100 $ · bet "+Math.min(BJ.bet,100)+" $"):P==="done"?BJ.msg:BJ.hands.map((h,i)=>(BJ.hands.length>1?(i===BJ.cur&&P==="player"?"▸ ":"")+"hand "+(i+1)+": ":"your hand: ")+cval(h)).join(" · ")+(dv?" · dealer "+(BJ.holeUp?"":"shows ")+dv:"")}
   if(m==="rl"){const{n,u}=rState(),tot=rTotal(),r=rnd(n);UI.st.textContent=u<TB?(RL.msg||"place your bets · "+Math.ceil(TB-u)+" s · bet "+tot+" / 100 $"):u<TL?"no more bets":r+" "+(r===0?"GREEN":REDS.includes(r)?"RED":"BLACK")+(RL.msg?" · "+RL.msg:"");
    for(const b of UI.chips.children)if(b.dataset.v)b.classList.toggle("on",+b.dataset.v===RL.chip);
    UI.cells.forEach((d,sp)=>{const v=RL.bets.get(sp);if(v)d.dataset.b=v;else delete d.dataset.b})}};
  // ====================== Personal (Dresscode) ======================
  const SUIT=[hex("#1d2029"),hex("#16181e"),hex("#0a0a0b")],SHIRT=[.93,.93,.9],TIE=hex("#5a1020");
  const staff=(D,x,z,yaw,t,rc,lean)=>{const fg=figure(D,C(M.t(x,FY,z),M.ry(yaw),M.t(0,1,0),M.rx(lean||0),M.t(0,-1,0)),[1.1,1.1,1.1],0,0,t,{rc,suit:SUIT});
   D.push({g:G.box,m:C(fg.ch,M.t(0,.46,.122),M.rx(-.1),M.s(.15,.24,.03)),c:SHIRT});D.push({g:G.box,m:C(fg.ch,M.t(0,.44,.14),M.rx(-.1),M.s(.036,.21,.012)),c:TIE});
   for(const s of[-1,1])D.push({g:G.box,m:C(fg.ch,M.t(s*.045,.6,.09),M.rz(s*.5),M.s(.07,.05,.06)),c:SHIRT});return fg};
  const pulse=(t0,len)=>{const k=(now()-t0)/len;return k<0||k>1?0:Math.sin(k*Math.PI)};
  let peerBJ=null,peerCards=0,peerPulse=-9;
  const npc=(D,t)=>{
   staff(D,BJT.x,BJT.z+.55,Math.PI,t,.2+.8*Math.max(pulse(BJ.pulse,.55),pulse(peerPulse,.55)),.06);/* Blackjack-Dealer teilt aus */
   const{u}=rState();staff(D,RLT.x,RW.z+.95,Math.PI,t,.15+.85*Math.max(u>22.8&&u<24.6?Math.sin((u-22.8)/1.8*Math.PI):0,u>33.4&&u<34.6?Math.sin((u-33.4)/1.2*Math.PI)*.6:0),.05);/* Croupier dreht den Kessel */
   staff(D,BART.x-4.65,BART.z,-Math.PI/2,t,.55,.16);/* Barkeeper lehnt am Tresen */
   staff(D,X(15.25),Z(7.4)+DZ,Math.PI,t,.32,.18)};/* Empfang schaut auf den Monitor */
  // ====================== Zeichnen (Karten, Chips, Gläser, Kugel) ======================
  let meHand=null,peerGlass=[];
  const dyn=t=>{const out=[],T=now();
   // Blackjack: eigene Karten (mit Austeil-Animation)
   const nh=BJ.hands.length;for(const v of BJ.vis){const s=BJ.seat;if(!s&&v.who!=="d")continue;const to=v.who==="d"?dealerPos(v.i):handPos(s,v.who,v.i,nh),k=ease((T-v.t0)/.38),
     p=[v.from[0]+(to[0]-v.from[0])*k,to[1]+Math.sin(k*Math.PI)*.12,v.from[2]+(to[2]-v.from[2])*k],th=v.who==="d"?Math.PI:Math.atan2(Math.cos(s.a),Math.sin(s.a)),fk=Math.min(1,(T-v.fl)/.35),
     face=v.down||(v.fl>0&&fk<.5)?52:v.c;out.push([{g:cardG[face],c:[1,1,1],tex:cardT},cardM(p,th,v.fl>0&&fk<1?fk*Math.PI:0)])}
   if(BJ.seat&&BJ.phase!=="idle"){const d=seatDir(BJ.seat);BJ.bets.forEach((b,i)=>{const t2=[-d[1],d[0]],o=nh>1?(i?.12:-.12):0;chipStack(out,BJT.x+d[0]*1.15+t2[0]*o,FY+.86,BJT.z+d[1]*1.15+t2[1]*o,b)})}
   if(BJ.seat)fronts(out,BJT.x+seatDir(BJ.seat)[0]*1.33,FY+.92,BJT.z+seatDir(BJ.seat)[1]*1.33,BJ.seat.a);
   if(!BJ.seat&&peerBJ)peerBJ.forEach((c,i)=>out.push([{g:cardG[c>51?52:c],c:[1,1,1],tex:cardT},cardM(dealerPos(i),Math.PI,0)]));
   // Roulette: eigene Einsätze auf dem Tableau + Chips vor dem Platz
   for(const[sp,a]of RL.bets){const p=spotW(sp);chipStack(out,p[0],p[1],p[2],a)}
   if(RL.seat){const s=RL.seat,dx=s.look[0]-s.x,dz=s.look[2]-s.z,l=Math.hypot(dx,dz);fronts(out,s.x+dx/l*.52,FY+.88,s.z+dz/l*.52,Math.atan2(dz,dx))}
   // Bar: eigenes Getränk
   if(DK.type){const s=barSeat(),tt=T-DK.t0;if(!s||tt>DL)DK.type=0;else glassAt(s,tt,meHand,DK.type,out)}
   for(const g of peerGlass)glassAt(g.s,g.t,g.hand,g.type,out);
   for(const q of peerItems)out.push(q);
   out.push([{g:G.sph,c:[.96,.95,.92]},C(M.t(...ballPos()),M.s(.03,.03,.03))]);
   peerGlass=[];peerItems=[];peerBJ=null;return out};
  let peerItems=[];
  // ====================== Mehrspieler ======================
  const mpFields=()=>{const s=CUR(),si=s?SEATS.indexOf(s):-1,dt=DK.type?Math.min(46,Math.round((now()-DK.t0)*10)):0,rb=[...RL.bets].slice(0,4).map(([sp,a])=>sp*1000+a);while(rb.length<4)rb.push(0);
   const bjp=!BJ.seat?0:BJ.phase==="bet"?1:BJ.phase==="done"?3:2,dvis=BJ.dealer.map((c,i)=>i===1&&!BJ.holeUp?52:c);
   return[si,DK.type?DK.type*100+dt:0,bjp,bjp>1?BJ.bets.reduce((a,b)=>a+b,0):0,bjp>1?pack(BJ.hands[0]||[]):0,bjp>1?pack(BJ.hands[1]||[]):0,bjp>1?pack(dvis):0,...rb]};
  const peerPose=b=>{const si=b[11];if(!(si>=0)||!SEATS[si])return null;const code=b[12]|0,type=Math.floor(code/100),tt=(code%100)/10;return{st:1,drop:.9-SEATS[si].h,dr:type&&SEATS[si].tid==="bar"?drinkArm(tt):0}};
  const peer=(b,fg,tb)=>{const si=b[11];if(!(si>=0)||!SEATS[si])return;const s=SEATS[si],code=b[12]|0,type=Math.floor(code/100),tt=(code%100)/10+(performance.now()-tb)/1000;
   if(type&&s.tid==="bar"&&tt<=DL){const f=fg.fas[0],hand=[f[12]-.36*f[4],f[13]-.36*f[5],f[14]-.36*f[6]];peerGlass.push({s,t:tt,hand,type})}
   if(s.tid==="blackjack"){fronts(peerItems,BJT.x+seatDir(s)[0]*1.33,FY+.92,BJT.z+seatDir(s)[1]*1.33,s.a);if(b[13]>1){const hs=[unpack(b[15]),unpack(b[16])].filter(h=>h.length),d=seatDir(s);
     hs.forEach((h,hi)=>h.forEach((c,i)=>peerItems.push([{g:cardG[c>51?52:c],c:[1,1,1],tex:cardT},cardM(handPos(s,hi,i,hs.length),Math.atan2(Math.cos(s.a),Math.sin(s.a)),0)])));
     chipStack(peerItems,BJT.x+d[0]*1.15,FY+.86,BJT.z+d[1]*1.15,b[14]|0);const dc=unpack(b[17]);peerBJ=dc;if(dc.length>peerCards)peerPulse=performance.now()/1000;peerCards=dc.length}}
   if(s.tid==="roulette"){const dx=s.look[0]-s.x,dz=s.look[2]-s.z,l=Math.hypot(dx,dz);fronts(peerItems,s.x+dx/l*.52,FY+.88,s.z+dz/l*.52,Math.atan2(dz,dx));
    for(let k=0;k<4;k++){const c=b[18+k]|0;if(c>0){const sp=Math.floor(c/1000),a=c%1000;if(SPOTS[sp]){const p=spotW(sp);chipStack(peerItems,p[0]+.012,p[1],p[2]+.012,a)}}}}};
  // ====================== Ablauf ======================
  const step=dt=>{const T=now();while(BJ.q.length&&BJ.q[0].at<=T)BJ.q.shift().fn();
   const{n,u}=rState();if(RL.round!==n){if(RL.round>=0&&RL.paid!==RL.round&&RL.bets.size){/* verpasste Auszahlung (Tab im Hintergrund) */const r=rnd(RL.round);let w=0;for(const[sp,a]of RL.bets)w+=a*wins(sp,r);setBal(bal+w)}RL.bets.clear();RL.msg="";RL.round=n}
   if(u>=TL&&RL.paid!==n){RL.paid=n;const r=rnd(n);if(RL.bets.size){let w=0;for(const[sp,a]of RL.bets)w+=a*wins(sp,r);setBal(bal+w);const net=w-rTotal();RL.msg=w?"you win "+w+" $":"no win";if(RL.seat)toast(r+" "+(r===0?"GREEN":REDS.includes(r)?"RED":"BLACK")+" · "+(w?"you win "+w+" $":"no win"),3500)}}
   refresh()};
  const onSit=s=>{try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}
   if(s.tid==="blackjack"){BJ.seat=s;BJ.phase="bet";BJ.vis=[];BJ.hands=[];BJ.dealer=[];BJ.q=[];BJ.msg="";if(!BJ.bet)BJ.bet=10;sched(1.1,()=>{if(BJ.seat===s&&BJ.phase==="bet"&&bal>=5)deal()})}/* der Dealer teilt dem Neuen direkt aus */
   if(s.tid==="roulette")RL.seat=s};
  const onStand=s=>{if(BJ.seat===s){if(BJ.phase!=="bet"&&BJ.phase!=="idle"&&BJ.phase!=="done")toast("hand forfeited",2500);BJ.seat=null;BJ.phase="idle";BJ.vis=[];BJ.q=[];BJ.hands=[];BJ.dealer=[]}if(RL.seat===s)RL.seat=null;DK.type=0;build("")};
  return{step,dyn,npc,rotor,mpFields,peerPose,peer,onSit,onStand,ui:()=>!!mode,setHand:f=>{meHand=f?[f[12]-.36*f[4],f[13]-.36*f[5],f[14]-.36*f[6]]:null},drinkArmMe:()=>DK.type?drinkArm(now()-DK.t0):0,
   resetPeers:()=>{peerBJ=null}}})();
