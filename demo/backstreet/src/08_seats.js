 // ======================= Sitzen auf jedem Stuhl/Hocker (alle Läden) =======================
 const SEAT=(()=>{const S={i:-1,k:0};
  const sit=i=>{const s=SEATS[i];S.i=i;S.last=i;P.x=s.x;P.z=s.z;P.y=s.fy;P.yaw=s.yaw;P.moving=false;vy=0;FP=0;keys.clear();camD=Math.min(camD,3)};
  const stand=()=>{const s=SEATS[S.i];S.i=-1;const f=[Math.sin(s.yaw),Math.cos(s.yaw)],r=[f[1],-f[0]];
   const cand=[[-.75,0],[-1.05,0],[0,.8],[0,-.8],[.95,0],[-.75,.6],[-.75,-.6]].map(([a,c])=>[s.x+f[0]*a+r[0]*c,s.z+f[1]*a+r[1]*c]);
   const free=([x,z])=>!COL.some(bb=>bb.length>4&&bb[4]>s.fy+.42&&x>bb[0]-.42&&x<bb[1]+.42&&z>bb[2]-.42&&z<bb[3]+.42);
   const pt=cand.find(free)||cand[0];P.x=pt[0];P.z=pt[1];P.y=s.fy;P.yaw=s.yaw+Math.PI};
  SEATS.forEach((s,i)=>INTER.push({b:s.b,x:s.x,z:s.z,r:.95,ok:()=>S.i<0&&!s.npc&&Math.abs(P.y-s.fy)<.5&&!driving,label:s.lab,btn:"Sit",act:()=>sit(i)}));
  STEPS.push(dt=>{S.k+=((S.i>=0?1:0)-S.k)*Math.min(1,dt*7)});
  return{busy:()=>S.i>=0,step:dt=>{P.moving=false;const s=SEATS[S.i];P.x=s.x;P.z=s.z;P.y=s.fy;const pe=$("prompt");pe.hidden=!!modal;pe.innerHTML=TOUCH?"":"<kbd>E</kbd>";pe.append("stand up");if(TOUCH)$("eBtn").textContent="Stand"},
   eBtn:()=>true,sitK:()=>S.k,drop:()=>{const s=SEATS[S.last??0];return s&&(S.i>=0||S.k>.01)?(.9-(s.top-s.fy))*S.k:0},
   key:()=>{if(S.i>=0){stand();return true}return false}}})();
 MODS.push(SEAT);
