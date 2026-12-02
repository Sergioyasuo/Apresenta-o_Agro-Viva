// imp.js · planta de implantação com setas, manchas e legenda (blocos 7 e 8)
// Estado: {k (0 isométrica → 1 planta), trail, axo, f59, leg (n itens visíveis), hot, fa (opac. das setas), lab, ext, fundos, doca, man (0–1 por mancha)}
(()=>{
// ---------- CALIBRAR: posições relativas (0 a 1) na Fig. 59. Abrir o bloco sozinho e apertar G.
const CFG={
  fundos:[[.66,.03],[.645,.15],[.62,.30]],            // acesso pelos fundos, praça agrícola
  feira:[[.33,.56],[.31,.44]],                         // prolongamento da seta de veículos até a feira
  doca:[[.20,.73],[.235,.63],[.26,.56]],               // serviço pela doca, junto à cozinha
  manchas:[ // [nome, cor, polígono]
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
const AR=[['M462 640 L492 566 Q506 532 532 503','#D4940A','ahm','Acesso de pedestres','pela praça de chegada'],['M808 712 L814 610 Q826 562 905 518','#002E27','ahv','Acesso de veículos','pelo estacionamento']].map(([d,c,m,t1,t2])=>{
  const pts=samp(d),e=el('path',{fill:'none',stroke:c,'stroke-width':3.5,'stroke-linecap':'round','marker-end':`url(#${m})`},ov),g=el('g',{},ov);
  const dot=el('circle',{r:6,fill:c,stroke:'#F5F0E2','stroke-width':2.5},g),a=tx(g,0,0,t1,{class:'a','text-anchor':'middle',fill:c}),b=tx(g,0,0,t2,{class:'s','text-anchor':'middle',fill:'#002E27'});
  return {pts,e,g,dot,a,b}});
const mk=(c,m,dash)=>el('path',{fill:'none',stroke:c,'stroke-width':3.5,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1,'marker-end':`url(#${m})`,opacity:0},ov);
const aF=mk('#D4940A','ahm'),aX=mk('#002E27','ahv'),aD=mk('#5B6B7A','ahs');
const lF=tx(ov,0,0,'Fundos · praça agrícola',{class:'a','text-anchor':'middle',fill:'#D4940A',opacity:0}),lD=tx(ov,0,0,'Serviço · doca',{class:'a','text-anchor':'middle',fill:'#5B6B7A',opacity:0});
const D=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L');
// manchas da implantação
const PT=CFG.manchas.map(([n,c,p])=>el('path',{d:D(p.map(PL))+'Z',fill:c,'fill-opacity':0,stroke:c,'stroke-width':1.5,'stroke-opacity':0},$('pat')));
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
  LD.forEach((d,i)=>{d.style.opacity=clamp(s.leg-i);d.classList.toggle('hot',i===7&&s.hot)});
  const fa=s.fa;
  AR.forEach((r,i)=>{let p=r.pts.map(q=>ap(Cm,q));if(i===1&&s.ext>0){const e=p[p.length-1],F=CFG.feira.map(PL);p=p.concat(F.map(f=>[lerp(e[0],f[0],s.ext),lerp(e[1],f[1],s.ext)]))}
    r.e.setAttribute('d',D(p));r.e.style.opacity=fa;const[x,y]=p[0];r.dot.setAttribute('cx',x);r.dot.setAttribute('cy',y);
    r.a.setAttribute('x',x);r.a.setAttribute('y',y+32);r.b.setAttribute('x',x);r.b.setAttribute('y',y+52);r.g.style.opacity=fa*s.lab});
  const draw=(e,pts,v)=>{e.setAttribute('d',D(pts.map(PL)));e.setAttribute('stroke-dashoffset',1-v);e.setAttribute('opacity',v>0?fa:0)};
  draw(aF,CFG.fundos,s.fundos);draw(aD,CFG.doca,s.doca);aD.setAttribute('stroke-dasharray',s.doca>=1?'.025 .02':'1 1');
  const[fx,fy]=PL(CFG.fundos[0]),[dx,dy]=PL(CFG.doca[0]);lF.setAttribute('x',fx);lF.setAttribute('y',fy+30);lF.setAttribute('opacity',clamp(s.fundos*3-2)*fa);
  lD.setAttribute('x',dx);lD.setAttribute('y',dy+30);lD.setAttribute('opacity',clamp(s.doca*3-2)*fa);
  PT.forEach((p,i)=>{const o=s.man[i];p.setAttribute('fill-opacity',(i?.78:.6)*o);p.setAttribute('stroke-opacity',o)});
};
// estado final do bloco 7 (= primeiro quadro do bloco 8)
IMP.FIM={k:1,trail:0,axo:0,f59:1,leg:9,hot:true,fa:.38,lab:.4,ext:1,fundos:1,doca:1,man:[1,1,1,1,1]};
})();
