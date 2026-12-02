// imp.js · planta de implantação com setas, manchas e legenda (blocos 7 e 8)
// Estado: {k (0 isométrica → 1 planta), trail, axo, f59 (planta, norte e escala), leg (n itens visíveis, legenda e números na planta), fa (opac. das setas), lab, av (0–1, acessos do Agro-Viva)}
(()=>{
// ---------- CALIBRAR: posições relativas (0 a 1) na Fig. 59. Abrir o bloco sozinho e apertar G.
const CFG={
  conj:[[[.035,.402],[.08,.402]],[[.104,.751],[.15,.751]]], // acessos do conjunto na planta (pedestres, veículos), como os triângulos da prancha A1
  // passo 2, acessos do Agro-Viva (av de 0 a 1): 1 pedestre, 2 veículos com bifurcação, 3 fundos
  ped:[[.219,.402]],                                   // a seta de pedestres continua reta, no mesmo eixo, até a fachada oeste
  trono:[[.232,.742]],                                 // a seta de veículos segue pela via até a bifurcação
  ramos:[
    [[.232,.742],[.243,.739],[.245,.70],[.245,.645],[.25,.615],[.27,.608],[.317,.608],[.317,.557]], // doca: sobe pela curva da via da praça de embarque, segue e vira para o edifício
    [[.232,.742],[.30,.734],[.362,.727],[.376,.715],[.376,.68],[.376,.557]]], // estacionamento: segue pela via e vira à esquerda até o Agro-Viva
  // as viradas são arredondadas (Chaikin, `liso`)
  fundos:[[.60,.368],[.557,.368]],                     // seta curta: acesso dos fundos pela praça agrícola
  nums:[[.171,.416],[.111,.215],[.125,.588],[.383,.314],[.29,.67],[.43,.65],[.565,.432],[.801,.432],[.414,.21]], // números da legenda na planta (1 a 9), posições da prancha A1
  pxm:1000/268.1,                                      // escala: px do palco por metro (Fig. 59 inteira = 268,1 m, como na prancha A1 em 1:500)
  norte:[100,712,56],escala:[72,800],                  // norte (centro, tamanho) e início da escala gráfica no palco
  nAng:[15,35.2],                                      // direção do norte da prancha A1 (ponta da barra no quadro 0–100)
  manchas:[ // [nome, cor, polígono] (não desenhadas; o bloco 9 usa o contorno do edifício)
    ['Edifício','#002E27',[[.235,.23],[.535,.23],[.535,.565],[.235,.565]]],
    ['Bananal','#6F8F55',[[.715,.17],[.98,.17],[.98,.88],[.41,.88],[.41,.745],[.715,.745]]],
    ['Praça agrícola','#B8A35C',[[.575,.18],[.705,.18],[.705,.72],[.575,.72]]],
    ['Praça de chegada','#D8BF8E',[[.06,.28],[.215,.28],[.215,.485],[.06,.485]]],
    ['Estacionamento','#A9A69B',[[.31,.585],[.535,.585],[.535,.73],[.31,.73]]]]
};
const {C,el,tx,seg,io,lerp,clamp}=GH,$=GH.$,ov=$('ov');
// planta (palco) → isométrica do bloco 6 (palco): afim ajustada por 8 pontos (edifícios, caixa d'água, estacionamento)
const A=[0.76447,-0.32243,0.92048,0.29928,-258.18875,615.26428],I=[1,0,0,1,0,0];
const inv=([a,b,c,d,e,f])=>{const q=a*d-b*c;return[d/q,-b/q,-c/q,a/q,(c*f-d*e)/q,(b*e-a*f)/q]};
const mul=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]];
const ap=(m,[x,y])=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]],Tr=(x,y)=>[1,0,0,1,x,y],css=m=>`matrix(${m.map(v=>+v.toFixed(5)).join(',')})`;
const Ai=inv(A),PL=([u,v])=>[520+u*1000,96+v*686.5];
// setas do bloco 6 (coordenadas do palco), levadas para a planta
const samp=d=>{const p=el('path',{d},ov),L=p.getTotalLength(),r=[];for(let i=0;i<=24;i++){const q=p.getPointAtLength(L*i/24);r.push(ap(Ai,[q.x,q.y]))}p.remove();return r};
const defs=el('defs',{},$('sv'));
[['ahm','#D4940A'],['ahv','#002E27'],['ahs','#5B6B7A']].forEach(([id,c])=>{const m=el('marker',{id,viewBox:'0 0 10 10',refX:6,refY:5,markerWidth:5,markerHeight:5,orient:'auto'},defs);el('path',{d:'M0 0 L10 5 L0 10z',fill:c},m)});
// mesmas setas, pontos e rótulos do último quadro do bloco 6 (#aP, #aV, #lP, #lV)
const AR=[['M500 546 L540 521','#D4940A','ahm','Acesso de pedestres','pela praça de chegada','#002E27',-30,44],['M724 593 L772 567','#002E27','ahv','Acesso de veículos e serviço','Pela via de acesso ao estacionamento e à doca','#002E27',11,47]].map(([d,c,m,t1,t2,c2,ox,oy])=>{
  const pts=samp(d),e=el('path',{fill:'none',stroke:c,'stroke-width':4,'stroke-linecap':'round','marker-end':`url(#${m})`},ov),g=el('g',{},ov);
  const dot=el('circle',{r:5.5,fill:c,stroke:'#F5F0E2','stroke-width':2},g),a=tx(g,0,0,t1,{class:'a','text-anchor':'middle',fill:c}),b=tx(g,0,0,t2,{class:'s','text-anchor':'middle',fill:c2});
  return {pts,e,g,dot,a,b,ox,oy}});
const mk=(c,m,dash)=>el('path',{fill:'none',stroke:c,'stroke-width':3.5,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1,'marker-end':`url(#${m})`,opacity:0},ov);
const RM=CFG.ramos.map(()=>mk('#002E27','ahv')),aF=mk('#D4940A','ahm');
const lF=tx(ov,0,0,'Fundos · praça agrícola',{class:'a','text-anchor':'start',fill:'#D4940A',opacity:0});
const D=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L');
// números da legenda sobre a planta
const NUM=CFG.nums.map((q,i)=>{const[x,y]=PL(q),g=el('g',{opacity:0},$('pat'));el('circle',{cx:x,cy:y,r:12,fill:'#002E27',stroke:'#F5F0E2','stroke-width':2},g);
  tx(g,x,y+4.5,i+1,{'text-anchor':'middle',fill:'#F5F0E2',style:"font:600 13px 'Inter Tight',sans-serif"});return g});
// norte e escala gráfica (aparecem com a planta)
const NS=el('g',{opacity:0},$('sv'));{const[nx,ny,ns]=CFG.norte,[ex,ey]=CFG.escala,m=CFG.pxm,F='#002E27',k=ns/100,[ax,ay]=CFG.nAng;
  // norte minimalista da prancha A1: círculo fino e barra grossa do centro para o norte
  el('circle',{cx:nx,cy:ny,r:38*k,fill:'none',stroke:F,'stroke-width':1.2},NS);
  el('line',{x1:nx,y1:ny,x2:nx+(ax-50)*k,y2:ny+(ay-50)*k,stroke:F,'stroke-width':9*k},NS);
  // escala gráfica da prancha A1: 0 · 5 · 10 · 25 · 50 m
  const X=[0,5,10,25,50].map(v=>ex+v*m);
  el('polyline',{points:'0,0 0,9 1,9 1,0 2,0 2,9 3,9 3,0 4,0 4,9'.split(' ').map(q=>{const[a,b]=q.split(',');return (X[a]).toFixed(1)+','+(ey+ +b)}).join(' '),fill:'none',stroke:F,'stroke-width':1.5,'stroke-linejoin':'miter'},NS);
  [0,5,10,25,50].forEach((v,i)=>tx(NS,X[i],ey+28,v,{'text-anchor':'middle',fill:F,style:"font:400 14px 'Inter Tight',sans-serif"}));
  tx(NS,X[4]+12,ey+9,'m',{fill:F,style:"font:400 14px 'Inter Tight',sans-serif"})}
// legenda
const LEG=['Praça de chegada','Edifício multiuso','Fundo Social','Agro-Viva','Doca','Estacionamento','Praça agrícola','Bananal',"Caixa d'água"];
LEG.forEach((n,i)=>{const d=document.createElement('div'),b=document.createElement('b');b.textContent=i+1;d.append(b,n);$('leg').appendChild(d)});
const LD=[...$('leg').children],axo=$('axo'),f59=$('f59'),trail=$('trail');
// figura para a grade de calibração (tecla G)
const FG={d:f59,r:[520,96,1000,686.5]};FG.at=(u,v)=>PL([u,v]);GH.figs.push(FG);

const IMP=window.IMP={CFG,PL,D,man:CFG.manchas.map(([n,c,p])=>({n,c,p:p.map(PL)}))};
IMP.draw=s=>{
  trail.style.opacity=s.trail;const k=s.k,Cm=A.map((v,i)=>lerp(v,I[i],k));
  axo.style.transform=css(mul(Cm,mul(Ai,Tr(250,40))));axo.style.opacity=s.axo;
  f59.style.transform=css(mul(Cm,Tr(520,96)));f59.style.opacity=s.f59;
  LD.forEach((d,i)=>{d.style.opacity=clamp(s.leg-i);NUM[i].setAttribute('opacity',clamp(s.leg-i)*s.f59)});NS.setAttribute('opacity',s.f59);
  const fa=s.fa;
  AR.forEach((r,i)=>{const T=CFG.conj[i].map(PL),n=r.pts.length-1;
    let p=r.pts.map((q,j)=>{const a=ap(Cm,q),u=j/n,b=[lerp(T[0][0],T[1][0],u),lerp(T[0][1],T[1][1],u)];return[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]});const av=s.av||0,v=io(seg(av,i?.3:0,i?.5:.3));if(v>0){const e=p[p.length-1],F=(i?CFG.trono:CFG.ped).map(PL);p=p.concat(F.map(f=>[lerp(e[0],f[0],v),lerp(e[1],f[1],v)]))}
    r.e.setAttribute('marker-end',i&&v>=1?'':`url(#${i?'ahv':'ahm'})`);
    r.e.setAttribute('d',D(p));r.e.style.opacity=fa;const[x,y]=p[0];r.dot.setAttribute('cx',x);r.dot.setAttribute('cy',y);
    const w=Math.max(r.a.getComputedTextLength(),r.b.getComputedTextLength()),lx=lerp(x+r.ox,x-16-w/2,k),ly=lerp(y+r.oy,y-4,k);
    r.a.setAttribute('x',lx);r.a.setAttribute('y',ly);r.b.setAttribute('x',lx);r.b.setAttribute('y',ly+20);r.g.style.opacity=fa*s.lab});
  // traçado parcial: a ponta da seta acompanha o traço enquanto ele cresce
  const cut=(P,v)=>{if(v>=1)return P;const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const m=L[L.length-1]*v,r=[P[0]];
    for(let i=1;i<P.length;i++){if(L[i]<m){r.push(P[i]);continue}const f=(m-L[i-1])/(L[i]-L[i-1]||1);r.push([lerp(P[i-1][0],P[i][0],f),lerp(P[i-1][1],P[i][1],f)]);break}return r};
  const liso=(P,n=4)=>{for(let k=0;k<n;k++){const r=[P[0]];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];r.push([.75*a[0]+.25*b[0],.75*a[1]+.25*b[1]],[.25*a[0]+.75*b[0],.25*a[1]+.75*b[1]])}r.push(P[P.length-1]);P=r}return P};
  const draw=(e,pts,v,sm)=>{if(sm)pts=liso(pts);e.setAttribute('d',D(cut(pts.map(PL),Math.max(v,.001))));e.setAttribute('stroke-dashoffset',0);e.setAttribute('opacity',v>.02?fa:0)};
  const av=s.av||0;RM.forEach((e,i)=>draw(e,CFG.ramos[i],io(seg(av,.5,.8)),1));draw(aF,CFG.fundos,io(seg(av,.8,1)));
  const[f0x,f0y]=PL(CFG.fundos[0]),[f1x]=PL(CFG.fundos[1]);lF.setAttribute('x',f0x+12);lF.setAttribute('y',f0y+6);lF.setAttribute('opacity',seg(av,.85,1)*fa);
};
// estado final do bloco 7 (= primeiro quadro do bloco Forma)
IMP.FIM={k:1,trail:0,axo:0,f59:1,leg:9,fa:1,lab:.4,av:1};
})();
