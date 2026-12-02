// imp.js · planta de implantação com setas, manchas e legenda (blocos 7 e 8)
// Estado: {k (0 isométrica → 1 planta), trail, axo, f59 (planta, norte e escala), leg (n itens visíveis, legenda e números na planta), fa (opac. das setas), lab, ext, av (0–1, acessos do Agro-Viva)}
(()=>{
// ---------- CALIBRAR: posições relativas (0 a 1) na Fig. 59. Abrir o bloco sozinho e apertar G.
const CFG={
  feira:[[.33,.56],[.31,.44]],                         // prolongamento da seta de veículos até a feira
  av:[ // acessos do Agro-Viva (passo 2), na ordem em que crescem
    [[.66,.03],[.645,.16],[.625,.29],[.565,.32]],        // fundos, pela praça agrícola
    [[.05,.385],[.222,.385]],                            // oeste, pela praça de chegada
    [[.09,.75],[.17,.75],[.21,.725],[.24,.67],[.28,.61],[.322,.565]], // sul, da rua pela praça de embarque
    [[.383,.64],[.383,.572]]],                           // estacionamento
  nums:[[.20,.44],[.12,.64],[.13,.24],[.43,.49],[.235,.61],[.455,.64],[.57,.42],[.82,.64],[.414,.21]], // números da legenda na planta (1 a 9)
  pxm:300/84,                                          // escala: px do palco por metro (largura do edifício na planta = 84 m)
  norte:[80,610],escala:[72,700],                      // posição do norte e da escala gráfica no palco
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
const AR=[['M462 640 L492 566 Q506 532 532 503','#D4940A','ahm','Acesso de pedestres','pela praça de chegada'],['M808 712 L814 610 Q826 562 905 518','#002E27','ahv','Acesso de veículos','pelo estacionamento']].map(([d,c,m,t1,t2])=>{
  const pts=samp(d),e=el('path',{fill:'none',stroke:c,'stroke-width':3.5,'stroke-linecap':'round','marker-end':`url(#${m})`},ov),g=el('g',{},ov);
  const dot=el('circle',{r:6,fill:c,stroke:'#F5F0E2','stroke-width':2.5},g),a=tx(g,0,0,t1,{class:'a','text-anchor':'middle',fill:c}),b=tx(g,0,0,t2,{class:'s','text-anchor':'middle',fill:'#002E27'});
  return {pts,e,g,dot,a,b}});
const mk=(c,m,dash)=>el('path',{fill:'none',stroke:c,'stroke-width':3.5,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1,'marker-end':`url(#${m})`,opacity:0},ov);
const AV=CFG.av.map(()=>mk('#D4940A','ahm'));
const lF=tx(ov,0,0,'Fundos · praça agrícola',{class:'a','text-anchor':'end',fill:'#D4940A',opacity:0});
const D=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L');
// números da legenda sobre a planta
const NUM=CFG.nums.map((q,i)=>{const[x,y]=PL(q),g=el('g',{opacity:0},$('pat'));el('circle',{cx:x,cy:y,r:12,fill:'#002E27',stroke:'#F5F0E2','stroke-width':2},g);
  tx(g,x,y+4.5,i+1,{'text-anchor':'middle',fill:'#F5F0E2',style:"font:600 13px 'Inter Tight',sans-serif"});return g});
// norte e escala gráfica (aparecem com a planta)
const NS=el('g',{opacity:0},$('sv'));{const[nx,ny]=CFG.norte,[ex,ey]=CFG.escala,m=CFG.pxm,F='#002E27';
  el('circle',{cx:nx,cy:ny,r:22,fill:'none',stroke:F,'stroke-width':1.5},NS);el('path',{d:`M${nx} ${ny-30} L${nx+9} ${ny+12} L${nx} ${ny+5} L${nx-9} ${ny+12}Z`,fill:F},NS);
  tx(NS,nx,ny-38,'N',{'text-anchor':'middle',fill:F,style:"font:600 15px 'Inter Tight',sans-serif"});
  [[0,10,1],[10,20,0],[20,50,1]].forEach(([a,b,f])=>el('rect',{x:ex+a*m,y:ey,width:(b-a)*m,height:6,fill:f?F:'none',stroke:F,'stroke-width':1},NS));
  [0,10,20,50].forEach(v=>tx(NS,ex+v*m,ey+24,v,{'text-anchor':'middle',fill:F,style:"font:500 13px 'Inter Tight',sans-serif"}));
  tx(NS,ex+50*m+10,ey+7,'m',{fill:F,style:"font:500 13px 'Inter Tight',sans-serif"})}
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
  AR.forEach((r,i)=>{let p=r.pts.map(q=>ap(Cm,q));if(i===1&&s.ext>0){const e=p[p.length-1],F=CFG.feira.map(PL);p=p.concat(F.map(f=>[lerp(e[0],f[0],s.ext),lerp(e[1],f[1],s.ext)]))}
    r.e.setAttribute('d',D(p));r.e.style.opacity=fa;const[x,y]=p[0];r.dot.setAttribute('cx',x);r.dot.setAttribute('cy',y);
    r.a.setAttribute('x',x);r.a.setAttribute('y',y+32);r.b.setAttribute('x',x);r.b.setAttribute('y',y+52);r.g.style.opacity=fa*s.lab});
  const draw=(e,pts,v)=>{e.setAttribute('d',D(pts.map(PL)));e.setAttribute('stroke-dashoffset',1-v);e.setAttribute('opacity',v>0?fa:0)};
  const av=s.av||0;AV.forEach((e,i)=>draw(e,CFG.av[i],io(seg(av,i*.15,i*.15+.55))));
  const[fx,fy]=PL(CFG.av[0][0]);lF.setAttribute('x',fx-14);lF.setAttribute('y',fy+10);lF.setAttribute('opacity',clamp(av*4-1)*fa);
};
// estado final do bloco 7 (= primeiro quadro do bloco Forma)
IMP.FIM={k:1,trail:0,axo:0,f59:1,leg:9,fa:1,lab:.4,ext:1,av:1};
})();
