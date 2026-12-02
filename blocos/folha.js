// folha.js · desenhos "Da folha à cobertura" (bloco 10) e o quadro final que abre o bloco 11
// Os desenhos são imagens com fundo transparente; cada troca alinha o desenho que sai sobre o que entra
// (as fendas da folha → as curvas da abstração → as aberturas da cobertura). Um traço mostarda conduz a passagem.
(()=>{
const F=window.FOLHA={},{seg,io,lerp}=GH;
// ---------- matrizes afins [a,b,c,d,e,f]: x' = a x + c y + e · y' = b x + d y + f
const M=(a,b,c,d,e,f)=>[a,b,c,d,e,f],I=M(1,0,0,1,0,0);
const mul=(p,q)=>[p[0]*q[0]+p[2]*q[1],p[1]*q[0]+p[3]*q[1],p[0]*q[2]+p[2]*q[3],p[1]*q[2]+p[3]*q[3],p[0]*q[4]+p[2]*q[5]+p[4],p[1]*q[4]+p[3]*q[5]+p[5]];
const inv=m=>{const D=m[0]*m[3]-m[1]*m[2];return[m[3]/D,-m[1]/D,-m[2]/D,m[0]/D,(m[2]*m[5]-m[3]*m[4])/D,(m[1]*m[4]-m[0]*m[5])/D]};
const ap=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]];
const place=(x,y,s)=>M(s,0,0,s,x,y);
// afim que leva os três pontos P aos três pontos Q
const aff=(P,Q)=>{const A=M(P[1][0]-P[0][0],P[1][1]-P[0][1],P[2][0]-P[0][0],P[2][1]-P[0][1],P[0][0],P[0][1]),B=M(Q[1][0]-Q[0][0],Q[1][1]-Q[0][1],Q[2][0]-Q[0][0],Q[2][1]-Q[0][1],Q[0][0],Q[0][1]);return mul(B,inv(A))};
// escala + translação (sem girar) que leva o par de pontos P ao par Q (centro no centro, distância na distância)
const zoom=(P,Q)=>{const cp=[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2],cq=[(Q[0][0]+Q[1][0])/2,(Q[0][1]+Q[1][1])/2],
  s=Math.hypot(Q[1][0]-Q[0][0],Q[1][1]-Q[0][1])/Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]);return M(s,0,0,s,cq[0]-s*cp[0],cq[1]-s*cp[1])};
// câmera: de V0 (o desenho que sai no seu lugar) até I (o que entra no seu lugar)
const camLerp=(V0,k)=>V0.map((v,i)=>lerp(v,I[i],k));
// ---------- desenhos (tamanho nativo em px) e lugar no palco de 1600 × 900
const IMG=[['folha1',552,323],['folha2',488,252],['folha3',600,350],['folha4',1373,610]];
const H=[place(400,266,1.45),place(373,280,1.75),place(350,238,1.5),place(114,215,1)];
// traços (px nativos de cada desenho)
const TEARS=[[[185,182],[160,122]],[[288,133],[272,85]],[[352,103],[340,62]],[[410,75],[400,32]],
  [[185,190],[235,285]],[[250,160],[300,255]],[[300,135],[350,235]],[[350,112],[400,205]],[[405,88],[450,180]]];
const KEEP=[6,7];   // as duas fendas que seguem para a abstração
const SLITS=[[[30,165],[100,145],[150,122],[200,100],[250,75],[300,52],[350,37],[400,27]],[[100,228],[150,212],[200,192],[250,160],[300,120],[350,82],[400,52],[450,35]]];
const ARC3=[[[103,168],[150,130],[200,100],[235,90],[280,80],[310,72]],[[190,205],[240,165],[280,140],[325,120],[380,105],[410,97]],[[320,270],[360,240],[400,215],[450,190],[500,170],[530,160]]];
const ARC4=[[[245,265],[300,225],[360,180],[420,150],[500,120],[560,100],[640,80]],[[440,330],[520,277],[600,238],[680,212],[760,195],[850,185],[940,185]],[[690,500],[760,445],[830,405],[900,372],[980,342],[1060,318],[1160,290]]];
// reamostragem por comprimento, para os traços se transformarem ponto a ponto
const N=28,rs=Q=>{const d=[0];for(let i=1;i<Q.length;i++)d.push(d[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));const L=d[d.length-1],o=[];
  for(let k=0;k<N;k++){const t=L*k/(N-1);let i=1;while(i<d.length-1&&d[i]<t)i++;const f=(t-d[i-1])/((d[i]-d[i-1])||1);o.push([lerp(Q[i-1][0],Q[i][0],f),lerp(Q[i-1][1],Q[i][1],f)])}return o};
const mid=Q=>{const r=rs(Q);return r[N>>1]};
// alinhamentos entre desenhos (nativo → nativo)
const F12=zoom(KEEP.map(i=>mid(TEARS[i])),SLITS.map(mid));
const F23=zoom(SLITS.map(mid),ARC3.slice(0,2).map(mid));
const F34=aff([[10,152],[580,180],[357,322]],[[35,255],[1335,345],[775,598]]);
// mundos: cada passagem acontece no espaço do desenho que entra
const W1=mul(H[1],F12),W2=mul(H[2],F23),W3=mul(H[3],F34);
F.T=[{a:W1,b:H[1],V0:mul(H[0],inv(W1))},{a:W2,b:H[2],V0:mul(H[1],inv(W2))},{a:W3,b:H[3],V0:mul(H[2],inv(W3))}];
// curvas no palco (cada uma no seu "lar")
const toS=(m,Q)=>rs(Q).map(p=>ap(m,p));
F.C={tears:TEARS.map(Q=>rs(Q)),slits:SLITS.map(rs),arc3:ARC3.map(rs),arc4:ARC4.map(rs)};
// ---------- montagem
const css=`#fl{position:absolute;inset:0;pointer-events:none}
#fl img{position:absolute;left:0;top:0;transform-origin:0 0;opacity:0;will-change:transform,opacity}
#fl svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#crumb{position:absolute;left:72px;bottom:34px;display:flex;gap:14px;align-items:center;font:500 16px 'Inter Tight',sans-serif;color:#002E28;opacity:0}
#crumb span{opacity:.32;transition:none}#crumb i{font-style:normal;opacity:.3}
#crumb b{display:inline-block;color:#D4940A;font-weight:700;margin-right:7px}
.flab{font:600 17px 'Inter Tight',sans-serif;paint-order:stroke;stroke:#F5F0E2;stroke-width:5px}
#topo{position:absolute;left:677.7px;top:217px;width:644.4px;height:auto;opacity:0;mix-blend-mode:multiply;transform-origin:50% 50%}`;
F.mount=(stage,before)=>{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const fl=document.createElement('div');fl.id='fl';fl.setAttribute('aria-hidden','true');
  fl.innerHTML=IMG.map(([n,w,h])=>`<img src="img/${n}.webp" width="${w}" height="${h}" alt="">`).join('')+'<img id="topo" src="img/cobertura_topo.webp" alt="">'
   +`<svg viewBox="0 0 1600 900"><g id="fln" fill="none" stroke-linecap="round" stroke-linejoin="round"></g><g id="flc"></g></svg>`
   +`<div id="crumb"><span><b>01</b>Fendas naturais</span><i>→</i><span><b>02</b>Abstração</span><i>→</i><span><b>03</b>Aberturas</span><i>→</i><span><b>04</b>Cobertura proposta</span></div>`;
  stage.insertBefore(fl,before||null);
  F.im=[...fl.querySelectorAll('img')].slice(0,4);F.topo=fl.querySelector('#topo');F.ln=fl.querySelector('#fln');F.crumb=fl.querySelector('#crumb');F.cs=[...F.crumb.querySelectorAll('span')];
  // setas de sol, luz e vento sobre o desenho 04 (mesmo desenho das setas do bloco 5)
  const cc=fl.querySelector('#flc'),A=[0,1,2].map(()=>GH.arrow(cc,'m',3.5)),Lg=[0,1,2].map(()=>GH.arrow(cc,'m',3)),Wd=GH.arrow(cc,'v',3.5);
  const lab=(s,c,anc)=>GH.tx(cc,0,0,s,{class:'flab',fill:c,opacity:0,'text-anchor':anc||'middle'});
  const L={s:lab('sol do norte','#D4940A'),l:lab('luz difusa do sul','#D4940A','end'),w:lab('vento SE','#002E28','start')};
  const o=[114,215],p=(x,y)=>[x+o[0],y+o[1]];
  // sol do norte batendo na cobertura cheia; luz difusa entrando pelos sheds; vento de sudeste atravessando
  const SUN=[[930,335],[1100,400],[1265,455]].map(([x,y])=>[[x+80,y-150],[x,y]]);
  const LUZ=[0,1,2].map(i=>{const m=ap(H[3],F.C.arc4[i][Math.round(N*.4)]);return[[m[0]-78,m[1]+64],[m[0]-12,m[1]+12]]});
  const qb=(a,c,b,n=18)=>[...Array(n+1).keys()].map(i=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]});
  const VEN=qb([1510,700],[1020,430],[420,330]);
  F.clima=(k,op=1)=>{if(!F.CLIMA)return;SUN.forEach((q,i)=>{A[i].set(q,k[0][i]);A[i].e.style.opacity=op});
    LUZ.forEach((q,i)=>{Lg[i].set(q,k[1][i]);Lg[i].e.style.opacity=op});Wd.set(VEN,k[2]);Wd.e.style.opacity=op;
    const sp=SUN[2][0],lp=LUZ[2][0],wp=VEN[0];
    L.s.setAttribute('x',sp[0]);L.s.setAttribute('y',sp[1]-14);L.l.setAttribute('x',lp[0]-6);L.l.setAttribute('y',lp[1]+34);L.w.setAttribute('x',wp[0]-60);L.w.setAttribute('y',wp[1]+30);
    L.s.setAttribute('opacity',k[3][0]*op);L.l.setAttribute('opacity',k[3][1]*op);L.w.setAttribute('opacity',k[3][2]*op)};
  return F};
F.mat=(el,m,op)=>{el.style.transform=`matrix(${m.map(v=>v.toFixed(5)).join(',')})`;el.style.opacity=Math.max(0,Math.min(1,op)).toFixed(3)};
F.path=Q=>'M'+Q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
// traço mostarda com halo de linho; k = quanto já foi desenhado (0 a 1)
F.LINHAS=false;   // traços mostarda desligados: só os desenhos conduzem a passagem
F.CLIMA=false;    // setas e rótulos de sol do norte, luz difusa e vento removidos (blocos 10 e 11)
F.stroke=(Q,k,op,w=4)=>{if(!F.LINHAS||k<=0||op<=0)return '';const d=`d="${F.path(Q)}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-k).toFixed(3)}"`;
  return `<path ${d} stroke="#F5F0E2" stroke-width="${w+4}" opacity="${(.7*op).toFixed(3)}"/><path ${d} stroke="#D4940A" stroke-width="${w}" opacity="${op.toFixed(3)}"/>`};
F.mixQ=(A,B,k)=>A.map((p,i)=>[lerp(p[0],B[i][0],k),lerp(p[1],B[i][1],k)]);
F.ap=ap;F.mul=mul;F.inv=inv;F.H=H;F.I=I;F.camLerp=camLerp;F.KEEP=KEEP;F.toS=toS;F.N=N;
// quadro final do bloco 10 (= primeiro do bloco 11): desenho 04, aberturas em mostarda, setas paradas
F.final=(op=1,arrows=1,lines=1)=>{F.im.forEach((e,i)=>F.mat(e,H[i],i===3?op:0));
  F.ln.innerHTML=F.C.arc4.map(Q=>F.stroke(Q.map(p=>ap(H[3],p)),1,.9*lines*op,3.5)).join('');
  F.crumb.style.opacity=(op*lines).toFixed(3);F.cs.forEach((s,i)=>s.style.opacity=i===3?1:.32);
  F.clima([[1,1,1],[1,1,1],1,[1,1,1]],arrows*op)};
})();
