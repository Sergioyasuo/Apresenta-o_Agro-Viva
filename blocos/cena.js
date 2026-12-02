// cena.js · modelo 3D ilustrativo do Agro-Viva, compartilhado pelos blocos 9 a 13
// Mundo em metros: x transversal (−42 a 42), y ao longo do eixo central (−30 a 30; norte = −y, sul = +y), z para cima.
// A vista de cima (TOP) coincide com o contorno do edifício na planta do térreo (Fig. 61) do bloco 11.
(()=>{
const S=window.CENA={},{lerp,clamp}=GH,PI=Math.PI;
S.L=84;S.D=60;S.H=5;S.AX=3.5;S.AY=2;S.SH=2.2;
// câmeras: az gira em planta (graus); el 90 = vista de cima, 0 = elevação
S.TOP={az:0,el:90,s:6.6,cx:1000,cy:460};
S.ISO={az:-30,el:36,s:7,cx:1060,cy:500};
S.mix=(a,b,k)=>({az:lerp(a.az,b.az,k),el:lerp(a.el,b.el,k),s:lerp(a.s,b.s,k),cx:lerp(a.cx,b.cx,k),cy:lerp(a.cy,b.cy,k)});
S.P=c=>{const a=c.az*PI/180,e=c.el*PI/180,ca=Math.cos(a),sa=Math.sin(a),se=Math.sin(e),ce=Math.cos(e);
  const f=(x,y,z=0)=>{const xr=x*ca-y*sa,yr=x*sa+y*ca;return[c.cx+xr*c.s,c.cy+yr*c.s*se-z*c.s*ce]};
  f.d=(x,y,z=0)=>x*sa+y*ca+z*.002;f.sa=sa;f.ca=ca;return f};
// cores e desenho
const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
S.hx=hx;S.rgb=(a,f=1)=>`rgb(${a.map(v=>Math.min(255,v*f)|0)})`;S.mixA=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const poly=S.poly=(Q,fill,st,op=1,sw=1)=>`<path d="M${Q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}Z" fill="${fill}" fill-opacity="${op}" stroke="${st||fill}" stroke-opacity="${st?1:op}" stroke-width="${st?sw:.6}" stroke-linejoin="round"/>`;
const line=S.line=(Q,st,w=1.4,op=1,dash)=>`<path d="M${Q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}" fill="none" stroke="${st}" stroke-width="${w}" stroke-opacity="${op}"${dash?` stroke-dasharray="${dash}"`:''} stroke-linecap="round" stroke-linejoin="round"/>`;
const WOOD=hx('#C79A5E'),WALL=hx('#E8D8B4'),GLASS='#E9C46A',EDGE='rgba(0,46,39,.45)';
S.WOOD=WOOD;
// malha 10 × 10 m no chão
S.grid=(P,op=.1,ext=[-60,60,-45,45])=>{let s='';for(let x=ext[0];x<=ext[1];x+=10)s+=line([P(x,ext[2]),P(x,ext[3])],'#002E27',1,op);for(let y=ext[2];y<=ext[3];y+=10)s+=line([P(ext[0],y),P(ext[1],y)],'#002E27',1,op);return s};
// cobertura: kx, ky curvaturas (Graph Mappers), c contração (picos), g afastamento das lâminas (sheds)
const tri=u=>1-Math.abs(((2*u)%1)*2-1);
S.fx=(u,c)=>lerp(Math.sin(PI*u),.6*Math.pow(tri(u),.8)+.4*Math.sin(PI*u),c);
S.fy=(v,c)=>Math.pow(Math.max(0,Math.sin(PI*v)),lerp(1,.55,c));
S.Z=(u,v,o,t=0)=>S.H+S.AX*(o.kx*S.fx(clamp(u),o.c)+(o.ax0||0))+S.AY*(o.ky*S.fy(clamp(v),o.c)+(o.ay0||0))+S.SH*(o.g||0)*t;
S.ZMAX=S.H+S.AX+S.AY;
const W=(u,v)=>[(u-.5)*S.L,(v-.5)*S.D];
const L=[-.45,-.35,.82];
// o: {kx,ky,c,g, op (opacidade da cobertura), walls (bool), wall (opacidade)}
S.roof=(P,o)=>{const NU=24,NV=6,F=[],op=o.op??1,wo=o.wall??1;
  const pt=(u,v,t)=>{const[x,y]=W(u,v);return[x,y,S.Z(u,v,o,t)]};
  for(let b=0;b<3;b++)for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){
    const u0=i/NU,u1=(i+1)/NU,t0=j/NV,t1=(j+1)/NV,v0=(b+t0)/3,v1=(b+t1)/3;
    const A=pt(u0,v0,t0),B=pt(u1,v0,t0),Cc=pt(u1,v1,t1),D=pt(u0,v1,t1);
    const dzx=((B[2]+Cc[2])-(A[2]+D[2]))/2/(S.L/NU),dzy=((D[2]+Cc[2])-(A[2]+B[2]))/2/(S.D/3/NV),n=Math.hypot(dzx,dzy,1),lam=Math.max(0,(-dzx*L[0]-dzy*L[1]+L[2])/n);
    F.push({d:P.d((A[0]+Cc[0])/2,(A[1]+Cc[1])/2,(A[2]+Cc[2])/2),s:poly([A,B,Cc,D].map(p=>P(...p)),S.rgb(WOOD,.62+.5*lam),null,op)})}
  // vidros dos sheds, voltados ao sul (+y)
  if(o.g>.01)for(let b=0;b<3;b++)for(let i=0;i<NU;i++){const u0=i/NU,u1=(i+1)/NU,v=(b+1)/3-1e-4,v2=Math.min(1,(b+1)/3+1e-4);
    const A=pt(u0,v,1),B=pt(u1,v,1),Cc=pt(u1,v2,0),D=pt(u0,v2,0);if(b===2){Cc[2]=S.Z(u1,1,o,0);D[2]=S.Z(u0,1,o,0)}
    F.push({d:P.d((A[0]+B[0])/2,A[1]+.01,(A[2]+D[2])/2),s:poly([A,B,Cc,D].map(p=>P(...p)),GLASS,null,op*.9)})}
  // paredes
  if(o.walls!==false&&wo>0){const side=(f,n,sh)=>{for(let i=0;i<n;i++){const a=f(i/n),b=f((i+1)/n);
      const z0=o.z0||0;F.push({d:P.d((a[0]+b[0])/2,(a[1]+b[1])/2,0),s:poly([P(a[0],a[1],z0),P(b[0],b[1],z0),P(b[0],b[1],b[2]),P(a[0],a[1],a[2])],S.rgb(WALL,sh),null,wo)})}};
    const e=(u,v,t)=>{const[x,y]=W(u,v);return[x,y,S.Z(u,v,o,t)]};
    side(k=>e(k,1,1),NU,.86);side(k=>e(k,0,0),NU,.7);side(k=>e(1,k,(3*k)%1),18,.74);side(k=>e(0,k,(3*k)%1),18,.8)}
  F.sort((a,b)=>a.d-b.d);return F.map(f=>f.s).join('')+(o.cn>0?S.contour(P,o,o.cn*op):'')};
// curvas de nível a cada 0,5 m (marching squares sobre a superfície)
S.contour=(P,o,op)=>{const NU=48,NV=36,z=[];let lo=1e9,hi=-1e9;
  for(let j=0;j<=NV;j++){z[j]=[];for(let i=0;i<=NU;i++){const v=S.Z(i/NU,j/NV,o,0);z[j][i]=v;if(v<lo)lo=v;if(v>hi)hi=v}}
  let d='';const q=(i,j)=>{const[x,y]=W(i/NU,j/NV);return P(x,y,z[j][i]+.03)},m=(a,b,f)=>[lerp(a[0],b[0],f),lerp(a[1],b[1],f)];
  for(let L=Math.ceil(lo/.5)*.5;L<hi;L+=.5)for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){
    const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],pts=[];
    for(let k=0;k<4;k++){const[a0,b0]=c[k],[a1,b1]=c[(k+1)%4],za=z[b0][a0],zb=z[b1][a1];
      if((za<L)!==(zb<L))pts.push(m(q(a0,b0),q(a1,b1),(L-za)/(zb-za)))}
    for(let k=0;k+1<pts.length;k+=2)d+=`M${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)}L${pts[k+1][0].toFixed(1)} ${pts[k+1][1].toFixed(1)}`}
  return d?`<path d="${d}" fill="none" stroke="#6B4A22" stroke-opacity="${(.5*op).toFixed(3)}" stroke-width=".9"/>`:''};
// seta mostarda desenhada aos poucos (k 0 a 1), pontos em metros
S.seta=(P,Q,k,op=1,w=3.5)=>{if(k<=0||op<=0)return '';const d=`d="M${Q.map(p=>P(...p).map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-k).toFixed(3)}"`;
  return `<path ${d} stroke="#F5F0E2" stroke-width="${w+3}" opacity="${(.85*op).toFixed(3)}"/><path ${d} stroke="#D4940A" stroke-width="${w}" opacity="${op.toFixed(3)}"${k>.9?' marker-end="url(#am)"':''}/>`};
// material retirado num corte: sólido mostarda entre a superfície ot (topo) e ob (fundo), erguido lift m
S.ghost=(P,ot,ob,lift,a)=>{if(a<=0)return '';const NU=24,NV=12,F=[],G=hx('#E0A21A');
  const pt=(u,v,o)=>{const[x,y]=W(u,v);return[x,y,S.Z(u,v,o)+lift]};
  for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const u0=i/NU,u1=(i+1)/NU,v0=j/NV,v1=(j+1)/NV,A=pt(u0,v0,ot),B=pt(u1,v0,ot),Cc=pt(u1,v1,ot),D=pt(u0,v1,ot);
    const dzx=((B[2]+Cc[2])-(A[2]+D[2]))/2/(S.L/NU),dzy=((D[2]+Cc[2])-(A[2]+B[2]))/2/(S.D/NV),n=Math.hypot(dzx,dzy,1),lam=Math.max(0,(-dzx*L[0]-dzy*L[1]+L[2])/n);
    F.push({d:P.d((A[0]+Cc[0])/2,(A[1]+Cc[1])/2,A[2]),s:poly([A,B,Cc,D].map(p=>P(...p)),S.rgb(G,.78+.3*lam),null,.5*a)})}
  const side=(f,n,sh)=>{for(let k=0;k<n;k++){const[u0,v0]=f(k/n),[u1,v1]=f((k+1)/n),a0=pt(u0,v0,ot),a1=pt(u1,v1,ot),b0=pt(u0,v0,ob),b1=pt(u1,v1,ob);
    F.push({d:P.d((a0[0]+a1[0])/2,(a0[1]+a1[1])/2,0),s:poly([a0,a1,b1,b0].map(p=>P(...p)),S.rgb(G,sh),null,.42*a)})}};
  side(k=>[k,0],NU,.8);side(k=>[k,1],NU,.9);side(k=>[0,k],NV,.72);side(k=>[1,k],NV,.86);
  F.sort((x,y)=>x.d-y.d);let s=F.map(f=>f.s).join('');
  for(const o of [ot,ob]){const e=[];for(let i=0;i<=NU;i++)e.push(pt(i/NU,0,o));for(let j=0;j<=NV;j++)e.push(pt(1,j/NV,o));for(let i=NU;i>=0;i--)e.push(pt(i/NU,1,o));for(let j=NV;j>=0;j--)e.push(pt(0,j/NV,o));
    s+=line(e.map(p=>P(...p)),'#8A5C00',1.5,a)}
  for(const[u,v]of[[0,0],[1,0],[1,1],[0,1]])s+=line([pt(u,v,ot),pt(u,v,ob)].map(p=>P(...p)),'#8A5C00',1.5,a);
  return s};
// arestas do topo em destaque (hx: frentes ao longo de x; hy: laterais ao longo de y)
S.arestas=(P,o,hx_,hy_)=>{const pt=(u,v)=>{const[x,y]=W(u,v);return P(x,y,S.Z(u,v,o)+.05)},r=[...Array(25).keys()].map(i=>i/24);let s='';
  if(hx_>0)for(const v of[0,1])s+=line(r.map(u=>pt(u,v)),'#D4940A',4,hx_);
  if(hy_>0)for(const u of[0,1])s+=line(r.map(v=>pt(u,v)),'#D4940A',4,hy_);return s};
// picos: faixas sobre as cristas (u = .25 e .75) e setas da contração em direção a elas
S.cristas=(P,o,a,k)=>{if(a<=0)return '';const pt=(u,v,dz=0)=>{const[x,y]=W(u,v);return[x,y,S.Z(u,v,o)+dz]};let s='';
  for(const uc of[.25,.75]){const Lq=[],Rq=[],C=[];for(let j=0;j<=24;j++){const v=j/24;Lq.push(P(...pt(uc-.03,v,.06)));Rq.unshift(P(...pt(uc+.03,v,.06)));C.push(P(...pt(uc,v,.1)))}
    s+=poly(Lq.concat(Rq),'#F0B400',null,.8*a)+line(C,'#B07800',2,a)}
  for(const v of[.3,.7])for(const[u0,u1]of[[.04,.2],[.46,.3],[.54,.7],[.96,.8]]){const Q=[];for(let i=0;i<=8;i++)Q.push(pt(lerp(u0,u1,i/8),v,1.1));s+=S.seta(P,Q,k,a,3)}
  return s};
// contorno e divisões da cobertura (cobertura transparente)
S.roofLines=(P,o,op=1)=>{const z=(u,v,t)=>S.Z(u,v,o,t),pt=(u,v,t)=>{const[x,y]=W(u,v);return P(x,y,z(u,v,t))};let s='';
  const edge=[];for(let i=0;i<=24;i++)edge.push(pt(i/24,0,0));for(let i=0;i<=24;i++)edge.push(pt(1,i/24,(i/8)%1));for(let i=24;i>=0;i--)edge.push(pt(i/24,1,1));for(let i=24;i>=0;i--)edge.push(pt(0,i/24,(i/8)%1));
  s+=line(edge,'#002E27',2.2,op);
  for(let b=1;b<3;b++){const q=[];for(let i=0;i<=24;i++)q.push(pt(i/24,b/3,0));s+=line(q,'#002E27',1.4,op*.8)}
  const ax=[];for(let j=0;j<=24;j++)ax.push(pt(.5,j/24,(j/8)%1));s+=line(ax,'#D4940A',1.6,op,'10 6');return s};
// caixa: faces visíveis conforme a câmera
S.box=(P,[x0,x1,y0,y1],z0,z1,col,op=1)=>{const c=Array.isArray(col)?col:hx(col),f=[];
  f.push(poly([P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)],S.rgb(c),EDGE,op));
  const yS=P.ca>0?y1:y0,xS=P.sa>0?x1:x0;
  f.push(poly([P(x0,yS,z0),P(x1,yS,z0),P(x1,yS,z1),P(x0,yS,z1)],S.rgb(c,.84),EDGE,op));
  f.push(poly([P(xS,y0,z0),P(xS,y1,z0),P(xS,y1,z1),P(xS,y0,z1)],S.rgb(c,.68),EDGE,op));
  return {d:P.d((x0+x1)/2,(y0+y1)/2,0),s:f.join('')}};
// pórticos da estrutura (viga curva transversal + pilares), a cada 10 m ao longo do eixo
const BEI=4;
S.zt=(x,y,o)=>{const u=x/S.L+.5,v=y/S.D+.5;if(u<0||u>1)return S.H-.35-(Math.abs(x)-S.L/2)*.08;return S.Z(u,v,o)-.35};
S.portico=(P,y,o,col,w=3,op=1)=>{const b=[];for(let x=-S.L/2-BEI;x<=S.L/2+BEI+.01;x+=2)b.push(P(x,y,S.zt(x,y,o)));
  let s=line(b,col,w,op);for(let x=-40;x<=40;x+=10)s+=line([P(x,y,0),P(x,y,S.zt(x,y,o))],col,w*.9,op);return s};
S.estrutura=(P,o,col,op=1)=>{const Y=[-30,-20,-10,0,10,20,30].sort((a,b)=>P.d(0,a)-P.d(0,b));let s='';
  for(const x of [-40,-20,0,20,40]){const q=[];for(let y=-30;y<=30;y+=2)q.push(P(x,y,S.zt(x,y,o)));s+=line(q,col,1.3,op*.7)}
  Y.forEach(y=>s+=S.portico(P,y,o,col,2.4,op));return s};
// colunas dos setores: último quadro do bloco 8 = primeiro quadro do bloco 9
S.COL=[['Convivência',2221,'convivencia',[['sala multiuso',285]]],['Comércio',1072,'comercio',[['feira',675]]],['Ensino',447,'ensino',[['lab. de ensino',150]]],
  ['Pesquisa',340,'pesquisa',[['lab. de pesquisa',147],['estufa',73.5]]],['Administração',202,'administracao',[]]].map(([n,v,k,env],i)=>{
  const h=380*v/2221,x=520+i*180;return {n,v,k,env,x,y:720-h,w:100,h,c:GH.SET[k]}});
S.colunas=p=>S.COL.map(c=>{const g=GH.el('g',{},p),r=GH.el('rect',{x:c.x,y:c.y,width:c.w,height:c.h,fill:c.c},g);let off=0;
  const E=c.env.map(([n,v])=>{const h=380*v/2221,e=GH.el('rect',{x:c.x,y:720-off-h,width:c.w,height:h,fill:'#fff','fill-opacity':.45,stroke:'#fff','stroke-width':1.5},g);off+=h;return e});
  const val=GH.tx(g,c.x+c.w/2,c.y-12,GH.fmt(c.v)+' m²',{class:'tv','text-anchor':'middle'}),nm=GH.tx(g,c.x+c.w/2,748,c.n,{class:'tl','text-anchor':'middle'});
  const et=GH.tx(g,c.x+c.w/2,772,c.env.map(([n,v])=>n+' '+GH.fmt(v,v%1?1:0)).join(' · '),{'text-anchor':'middle',style:"font:500 14px 'Inter Tight',sans-serif;fill:#002E27"});
  return {c,g,r,E,val,nm,et}});
// ---------- forma (blocos 9 e 10): setores em caixas → volume único → cobertura
// caixas: [x0,x1,y0,y1, altura, setor] — leitura da setorização (Fig. 62): eixo central em x = 0
S.BOX=[[-42,0,-30,10,5,'convivencia'],[-42,0,10,30,4.5,'comercio'],[0,28,-30,10,4,'pesquisa'],[28,42,-30,10,3.5,'administracao'],[0,42,10,30,4,'ensino']];
S.morros=(op)=>{let d='M700 470';for(let i=0;i<=22;i++){const x=700+i*40,y=372-62*Math.pow(Math.abs(Math.sin(i*.9+.4)),1.4)-26*Math.sin(i*.37);d+=` L${x} ${y.toFixed(1)}`}return `<path d="${d} L1580 470Z" fill="#002E27" opacity="${op.toFixed(3)}"/>`};
// f: {g crescimento, u união, mo (0 caixas → 1 volume), kx, ky, c, gs (sheds), hills, op, wall, grid}
S.forma=(P,f)=>{const al=f.alpha??1;if(al<=0)return '';let s=f.grid===false?'':S.grid(P,.1*(f.gridop??1));if(f.hills>0)s=S.morros(.13*f.hills)+s;
  const Zm=S.ZMAX*(f.zf??1);
  if(f.mo<1){let ar='';const B=S.BOX.map(([x0,x1,y0,y1,h,k])=>{const mx=(x0+x1)/2,my=(y0+y1)/2,ox=mx/42*10*(1-f.u),oy=my/30*8*(1-f.u),g=f.g,
      a=mx+ox+(x0-mx)*g,b=mx+ox+(x1-mx)*g,c0=my+oy+(y0-my)*g,c1=my+oy+(y1-my)*g;
      if(f.ar1>0){const n=Math.hypot(mx,my),dx=mx/n,dy=my/n,sx=mx+ox+dx*4,sy=my+oy+dy*4;ar+=S.seta(P,[[sx,sy,Zm+2.5],[sx-dx*9,sy-dy*9,Zm+2.5]],f.ar1k??1,f.ar1)}
      return S.box(P,[a,b,c0,c1],0,Math.max(.05,Zm),hx(GH.SET[k]),1)});
    s+=`<g opacity="${(1-f.mo).toFixed(3)}">${B.sort((a,b)=>a.d-b.d).map(b=>b.s).join('')}${ar}</g>`}
  if(f.mo>0){const o={kx:f.kx,ky:f.ky,c:f.c,ax0:1-f.kx,ay0:1-f.ky},B=S.BOX.map(([x0,x1,y0,y1,h,k])=>S.box(P,[x0,x1,y0,y1],0,.8,hx(GH.SET[k]),1));
    let x='';(f.gh||[]).forEach(q=>{if(q.a<=0)return;x+=S.ghost(P,q.top,o,q.lift,q.a);
      for(const[u,v]of[[.08,.2],[.3,.75],[.5,.45],[.7,.2],[.92,.7],[.2,.5],[.8,.5]]){const[px,py]=W(u,v),z0=S.Z(u,v,o)+.4,z1=S.Z(u,v,q.top)+q.lift+2.2;
        if(z1-z0>3)x+=S.seta(P,[[px,py,z0],[px,py,z1]],q.k,q.a,3)}});
    s+=`<g opacity="${f.mo.toFixed(3)}">${B.sort((a,b)=>a.d-b.d).map(b=>b.s).join('')}${S.roof(P,Object.assign({g:f.gs||0,z0:.8,op:f.op??1,wall:f.wall??1,cn:f.cn||0},o))}${S.arestas(P,o,f.hx||0,f.hy||0)}${S.cristas(P,o,f.rib||0,f.ra??1)}${x}</g>`}
  return al<1?`<g opacity="${al.toFixed(3)}">${s}</g>`:s};
// definição do Grasshopper (terço esquerdo do palco)
S.def=p=>{const G=GH,g=G.el('g',{},p);
  const sl=[['Largura',42],['Profundidade',40],['Altura',12]].map(([t,max],i)=>G.slider(g,{x:40,y:205+i*40,w:230,t,max,d:1,u:' m'}));
  const nB=G.node(g,{x:290,y:200,w:110,t:'Box',ins:['L','P','A'],outs:['caixas']}),nU=G.node(g,{x:420,y:230,w:110,t:'Solid Union',ins:['caixas'],outs:['volume']});
  const mX=G.mapper(g,{x:40,y:370,s:120,t:'Graph Mapper X · transversal'}),nX=G.node(g,{x:290,y:350,w:120,t:'Curvatura X',ins:['volume','curva'],outs:['sup.']});
  const mY=G.mapper(g,{x:40,y:540,s:120,t:'Graph Mapper Y · longitudinal'}),nY=G.node(g,{x:420,y:470,w:120,t:'Curvatura Y',ins:['sup.','curva'],outs:['sup.']});
  const nK=G.node(g,{x:290,y:640,w:120,t:'Picos',ins:['sup.','fator'],outs:['sup.']}),sK=G.slider(g,{x:40,y:700,w:230,t:'Contração',max:1,d:2});
  const nC=G.node(g,{x:430,y:660,w:100,t:'Cobertura',ins:['sup.'],outs:[]});
  const W=[[sl[0].o,nB.i(0)],[sl[1].o,nB.i(1)],[sl[2].o,nB.i(2)],[nB.o(0),nU.i(0)],[nU.o(0),nX.i(0)],[mX.o,nX.i(1)],[nX.o(0),nY.i(0)],[mY.o,nY.i(1)],[nY.o(0),nK.i(0)],[sK.o,nK.i(1)],[nK.o(0),nC.i(0)]].map(([a,b])=>G.wire(g,a,b));
  return {g,sl,mX,mY,sK,N:[nB,nU,nX,nY,nK,nC],W,
    set(s){s.sl.forEach((v,i)=>sl[i].set(v));mX.set(q=>s.kx*S.fx(q,s.c));mY.set(q=>s.ky*S.fy(q,s.c));sK.set(s.c);
      W.forEach((w,i)=>w.set(s.w[i]));this.N.forEach((n,i)=>{n.st(s.st[i]);n.show(s.sn[i])});
      [sl[0],sl[1],sl[2]].forEach(x=>x.g.style.opacity=s.ss);mX.g.style.opacity=s.mx;mY.g.style.opacity=s.my;sK.g.style.opacity=s.sk}}};
S.DEF_FIM={sl:[42,40,10.4],kx:1,ky:1,c:1,w:Array(11).fill(1),st:[2,2,2,2,2,1],sn:Array(6).fill(1),ss:1,mx:1,my:1,sk:1};
S.FORMA_FIM={g:1,u:1,mo:1,kx:1,ky:1,c:1,hills:1};
// ---------- térreo (blocos 11 e 12): figuras alinhadas ao contorno da cobertura vista de cima
S.F61=[617.4,102.6,777.6,736.7];S.F62=[676.8,223.1,638.3,474.3];
// setas de acesso do bloco 7, levadas para o quadro do térreo (contorno do edifício na Fig. 59 → na Fig. 61)
S.FLUXOS={ped:[[276.4,493.9],[312,474.3],[347.4,455.7],[382.7,438.2],[417.9,421.7],[452.9,406.2],[487.7,391.8],[522.4,378.3]],
  vei:[[627.4,866.8],[683.6,847.6],[742.2,831.8],[803.1,819.2],[866.4,809.9],[898.4,652],[861.4,510.2]],
  fun:[[1508.2,25.6],[1480.5,167.4],[1434.3,344.7]],doca:[[658.1,853],[722.8,734.8],[769,652]]};
// cores da setorização (Fig. 62)
S.SETOR62=[['Convivência','#E3D8C5'],['Comércio e feira','#F0CF86'],['Ensino','#C2DCD9'],['Pesquisa','#9EB8A1'],['Administração','#E2BBA0']];
// setas de sol, luz e vento do bloco 10 (último quadro), desenhadas na câmera dada
S.clima=(ov,lab)=>{const A=[0,1].map(()=>GH.arrow(ov,'m',3.5)),Lg=[0,1].map(()=>GH.arrow(ov,'m',2.5)),Wd=GH.arrow(ov,'v',3.5);
  const mk=(s,c,anc)=>GH.tx(ov,0,0,s,{class:'alab',fill:c,opacity:0,'text-anchor':anc||'middle'});const lS=mk('sol do norte','#D4940A'),lL=mk('luz difusa do sul','#D4940A'),lW=mk('vento SE','#002E27','end');
  return (P,k,op=1)=>{const z=S.H+S.AX+S.AY;
    A.forEach((a,i)=>{a.set([P(i?16:-18,-52,30),P(i?14:-16,-17,z+1)],k[0][i]);a.e.style.opacity=op});
    Lg.forEach((a,i)=>{a.set([P(i?15:-15,34,15),P(i?15:-15,11,S.H+2)],k[1][i]);a.e.style.opacity=op});
    Wd.set([P(56,44,7),P(24,20,7),P(-34,-26,8)],k[2]);Wd.e.style.opacity=op;
    [[lS,P(0,-52,34),k[3][0]],[lL,P(-15,38,19),k[3][1]],[lW,P(56,44,10),k[3][2]]].forEach(([e,p,v])=>{e.setAttribute('x',p[0]+(e===lW?20:0));e.setAttribute('y',p[1]);e.setAttribute('opacity',v*op)})}};
// ---------- cortes (blocos 12 e 13). CALIBRAR: posições relativas (0 a 1) nos cortes; tecla G mostra a grade.
S.CORTE={
  chaoA:.9, chaoB:.88,                      // linha do chão em cada corte
  eixoB:.5, beiral:[.065,.11,.89,.935], cotaY:.40,
  agua:[[.30,.52],[.222,.545],[.218,.86],[.30,.9]],   // cobertura → calha → condutor junto ao pilar → cisterna
  ar:[[.705,.86],[.705,.70],[.75,.62]]                 // tijolo vazado nos sanitários → fresta da laje mais alta
};
// Corte B no palco: chão em y = 640
S.WB=1400;S.HB=S.WB*833/3200;S.BOXB=[100,640-S.CORTE.chaoB*S.HB,S.WB,S.HB];
// câmera de elevação que coincide com o Corte B (prédio de x .065 a .935 da figura = 92 m com os beirais)
S.ELEV={az:0,el:0,s:S.WB*(S.CORTE.beiral[3]-S.CORTE.beiral[0])/92,cx:100+S.WB*.5,cy:640};
})();
