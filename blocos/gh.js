// gh.js · base comum dos blocos 7 a 13
// Palco 1600×900, linha do tempo com paradas (mesmo protocolo dos blocos 1 a 6),
// componentes estilo Grasshopper (node, fio, slider, graph mapper, panel), mini-mapa e figuras.
(()=>{
const NS='http://www.w3.org/2000/svg',G=window.GH={};
const C=G.C={f:'#002E27',m:'#D4940A',l:'#F5F0E2',b:'#E8D8B4',p:'#F3E3A6',g:'#9FB3A8',w:'#C79A5E'};
// Cores de setor: mesmas famílias do bloco 4 e da setorização (Fig. 62), mais saturadas para ler sobre o linho
G.SET={convivencia:'#C9B48E',comercio:'#E6B656',ensino:'#86B3AE',pesquisa:'#7E9F7E',administracao:'#D49576',feira:'#E9C46A'};
const clamp=G.clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=G.seg=(t,a,b)=>clamp((t-a)/(b-a));
G.io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;G.out=x=>1-Math.pow(1-x,3);
const lerp=G.lerp=(a,b,x)=>a+(b-a)*x;
G.win=(t,a,b,c,d)=>seg(t,a,b)*(1-seg(t,c,d));
const $=G.$=id=>document.getElementById(id);
const el=G.el=(tag,at,p)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(p)p.appendChild(e);return e};
const tx=G.tx=(p,x,y,s,at={})=>{const e=el('text',Object.assign({x,y},at),p);e.textContent=s;return e};
G.op=(e,v)=>{e.style.opacity=v};
const fmt=G.fmt=(v,d=0)=>v.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
G.stage=$('stage');G.svg=$('sv');
const grip=(g,x,y)=>el('circle',{cx:x,cy:y,r:5,fill:C.l,stroke:C.m,'stroke-width':2},g);

// ---------- componentes
G.node=(p,{x,y,w=150,t,ins=[],outs=[]})=>{
  const n=Math.max(ins.length,outs.length,1),h=40+n*22,g=el('g',{},p),gy=i=>y+46+i*22;
  const hl=el('rect',{x:x-5,y:y-5,width:w+10,height:h+10,rx:10,fill:'none',stroke:C.m,'stroke-width':3,opacity:0},g);
  const bg=el('rect',{x,y,width:w,height:h,rx:6,fill:C.f},g);
  const tt=tx(g,x+w/2,y+21,t,{class:'tn','text-anchor':'middle'});
  el('line',{x1:x+8,x2:x+w-8,y1:y+31,y2:y+31,stroke:C.l,'stroke-opacity':.2},g);
  ins.forEach((s,i)=>{grip(g,x,gy(i));tx(g,x+11,gy(i)+4,s,{class:'tg'})});
  outs.forEach((s,i)=>{grip(g,x+w,gy(i));tx(g,x+w-11,gy(i)+4,s,{class:'tg','text-anchor':'end'})});
  // estado: 0 a seguir · 1 etapa atual (mostarda) · 2 já vista (cinza-esverdeado)
  const st=s=>{if(st.s===s)return;st.s=s;bg.setAttribute('fill',[C.f,C.m,'#6F8C80'][s]);tt.style.fill=s===1?C.f:''};
  return {g,i:k=>[x,gy(k)],o:k=>[x+w,gy(k)],lit:v=>hl.setAttribute('opacity',v),st,show:v=>{g.style.opacity=v}};
};
G.wire=(p,a,b,lab,lx,ly)=>{
  const dx=Math.max(40,Math.abs(b[0]-a[0])*.5);
  const e=el('path',{d:`M${a[0]} ${a[1]} C${a[0]+dx} ${a[1]} ${b[0]-dx} ${b[1]} ${b[0]} ${b[1]}`,fill:'none',stroke:C.m,'stroke-width':3,'stroke-linecap':'round',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1,opacity:0},p);
  const L=lab?tx(p,lx??(a[0]+b[0])/2,ly??(a[1]+b[1])/2-10,lab,{class:'tw','text-anchor':'middle',opacity:0}):null;
  return {e,set:k=>{e.setAttribute('stroke-dashoffset',1-k);e.setAttribute('opacity',k>0?1:0);if(L)L.setAttribute('opacity',seg(k,.6,1))}};
};
// fio que chega pela esquerda / sai pela direita do palco
G.inW=(p,to,lab)=>G.wire(p,[-20,to[1]],to,lab,Math.max(44,(to[0]-20)/2),to[1]-12);
G.outW=(p,from,lab)=>G.wire(p,from,[1620,from[1]],lab,Math.min(1540,(from[0]+1600)/2),from[1]-12);
G.slider=(p,{x,y,w=230,t,min=0,max=1,d=0,u=''})=>{
  const g=el('g',{},p),r0=x+100,r1=x+w-64;
  el('rect',{x,y,width:w,height:32,rx:5,fill:'#fff',stroke:C.f,'stroke-opacity':.25},g);
  tx(g,x+9,y+21,t,{class:'ts'});
  el('line',{x1:r0,x2:r1,y1:y+16,y2:y+16,stroke:C.f,'stroke-opacity':.3,'stroke-width':2},g);
  const k=el('circle',{cy:y+16,r:7,fill:C.m},g),v=tx(g,x+w-11,y+21,'',{class:'ts','text-anchor':'end'});
  grip(g,x+w,y+16);
  const set=val=>{k.setAttribute('cx',lerp(r0,r1,clamp((val-min)/(max-min))));v.textContent=fmt(val,d)+u};set(min);
  return {g,set,o:[x+w,y+16]};
};
G.mapper=(p,{x,y,s=150,t})=>{
  const g=el('g',{},p);tx(g,x,y-9,t,{class:'ts'});
  el('rect',{x,y,width:s,height:s,rx:4,fill:'#fff',stroke:C.f,'stroke-opacity':.25},g);
  for(let i=1;i<4;i++){const q=s*i/4;el('line',{x1:x+q,x2:x+q,y1:y,y2:y+s,stroke:C.f,'stroke-opacity':.1},g);el('line',{x1:x,x2:x+s,y1:y+q,y2:y+q,stroke:C.f,'stroke-opacity':.1},g)}
  const c=el('path',{fill:'none',stroke:C.f,'stroke-width':2.5},g),pt=[0,1].map(()=>el('circle',{r:5.5,fill:C.m,stroke:'#fff','stroke-width':2},g));
  grip(g,x+s,y+s/2);
  const P=(u,v)=>[x+8+u*(s-16),y+s-8-clamp(v)*(s-16)];
  const set=f=>{let d='';for(let i=0;i<=40;i++){const[a,b]=P(i/40,f(i/40));d+=(i?'L':'M')+a.toFixed(1)+' '+b.toFixed(1)}c.setAttribute('d',d);
    [.25,.75].forEach((u,i)=>{const[a,b]=P(u,f(u));pt[i].setAttribute('cx',a);pt[i].setAttribute('cy',b)})};
  set(()=>0);return {g,set,o:[x+s,y+s/2]};
};
G.panel=(p,{x,y,w=300,lines=[]})=>{
  const g=el('g',{},p),r=el('rect',{x,y,width:w,height:40,rx:4,fill:C.p,stroke:'#C9B46A'},g);let T=[];
  const set=L=>{if(L.join('|')===set.k)return;set.k=L.join('|');T.forEach(e=>e.remove());T=L.map((s,i)=>tx(g,x+12,y+25+i*21,s,{class:'mono'}));r.setAttribute('height',16+L.length*21)};
  set(lines);grip(g,x,y+20);return {g,set,i:[x,y+20]};
};

// setas animadas (pontos no palco); cor mostarda ou verde
const defs=el('defs',{},G.svg);
[['am',C.m],['av',C.f],['al',C.l]].forEach(([id,c])=>{const m=el('marker',{id,viewBox:'0 0 10 10',refX:6,refY:5,markerWidth:4.5,markerHeight:4.5,orient:'auto'},defs);el('path',{d:'M0 0 L10 5 L0 10z',fill:c},m)});
G.arrow=(p,c='m',wd=4)=>{const e=el('path',{fill:'none',stroke:{m:C.m,v:C.f,l:C.l}[c],'stroke-width':wd,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':'1 1',opacity:0},p);
  return {e,set:(pts,k)=>{const d=pts.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ');e.setAttribute('d',d);
    e.setAttribute('stroke-dashoffset',1-k);e.setAttribute('opacity',k>0?1:0);if(k>.9)e.setAttribute('marker-end',`url(#a${c})`);else e.removeAttribute('marker-end')}}};

// ---------- mini-mapa da definição (canto inferior direito)
const MM={1:[0,42],2:[16,42],3:[32,42],4:[48,42],5:[64,42],6:[80,42],7:[118,42],8:[160,14],9:[160,70],10:[204,70],11:[204,14],12:[248,14],13:[292,42]};
const ME=[[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[7,9],[9,10],[8,11],[11,12],[12,13],[10,13]];
G.mini=(cur,x=1236,y=792)=>{
  const g=el('g',{transform:`translate(${x} ${y})`},G.svg);tx(g,0,-6,'definição',{class:'ts',opacity:.6});
  ME.forEach(([a,b])=>{const[x1,y1]=MM[a],[x2,y2]=MM[b];el('path',{d:`M${x1} ${y1} C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}`,fill:'none',stroke:b<=cur?C.g:C.f,'stroke-opacity':b<=cur?1:.2,'stroke-width':1.5},g)});
  const R={};for(const n in MM){const[cx,cy]=MM[n],s=n>6?[26,18]:[11,11];
    R[n]=el('rect',{x:cx-s[0]/2,y:cy-s[1]/2,width:s[0],height:s[1],rx:3,fill:n==cur?C.m:n<cur?C.g:'none',stroke:n==cur?C.m:C.f,'stroke-opacity':n<=cur?0:.35},g);
    if(n>6)tx(g,cx,cy+4,n,{'text-anchor':'middle',style:`font:600 11px 'Inter Tight',sans-serif;fill:${n<=cur?C.l:C.f};opacity:${n<=cur?1:.5}`})}
  return {all:v=>{for(const n in R)if(n!=cur)R[n].setAttribute('fill',v?C.m:n<cur?C.g:'none')}};
};

// ---------- figuras (imagens das pastas PLANTAS e DIAGRAMAS, em blocos/img/)
G.figs=[];
G.fig=(box,src,label)=>{
  // a própria imagem é o elemento animado (opacidade, recorte, rotação), para o multiply agir sobre o fundo
  const pos=e=>{e.className='fig';Object.assign(e.style,{left:box[0]+'px',top:box[1]+'px',width:box[2]+'px',height:box[3]+'px',opacity:0})};
  const im=new Image();im.alt=label;pos(im);G.stage.insertBefore(im,G.svg);
  const f={d:im,im,ok:false,r:[...box]};
  im.onload=()=>{f.ok=true;const s=Math.min(box[2]/im.naturalWidth,box[3]/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;f.r=[box[0]+(box[2]-w)/2,box[1]+(box[3]-h)/2,w,h]};
  im.onerror=()=>{const d=document.createElement('div');pos(d);d.classList.add('miss');d.style.opacity=im.style.opacity;im.replaceWith(d);f.d=d;const s=document.createElement('span');s.textContent=label;const sm=document.createElement('small');sm.textContent=' · falta '+src;s.append(document.createElement('br'),sm);d.appendChild(s)};
  im.src=src;
  // posição relativa (0 a 1) dentro da imagem → coordenada do palco
  f.at=(u,v)=>[f.r[0]+u*f.r[2],f.r[1]+v*f.r[3]];
  G.figs.push(f);return f;
};
// tecla G: grade 0–1 sobre as figuras, para calibrar setas e destaques
let cal=null;
const grid=()=>{if(cal){cal.remove();cal=null;return}cal=el('g',{class:'cal'},G.svg);
  G.figs.forEach(f=>{if(f.d.style.opacity<.05)return;for(let i=0;i<=10;i++){const[a,b]=f.at(i/10,0),[c,d]=f.at(i/10,1),[e,h]=f.at(0,i/10),[k,m]=f.at(1,i/10);
    el('line',{x1:a,y1:b,x2:c,y2:d},cal);el('line',{x1:e,y1:h,x2:k,y2:m},cal);tx(cal,a+2,b+12,(i/10).toFixed(1));tx(cal,e+2,h-3,(i/10).toFixed(1))}})};

// ---------- quadro de outro bloco, congelado no instante t (mesma página, mesmas fontes)
G.congela=(src,t)=>{const f=document.createElement('iframe');f.src=src;f.setAttribute('tabindex','-1');f.setAttribute('aria-hidden','true');
  Object.assign(f.style,{position:'absolute',left:0,top:0,width:'1600px',height:'900px',border:0,pointerEvents:'none'});G.stage.insertBefore(f,G.stage.firstChild);
  const go=()=>{try{const w=f.contentWindow;if(w.__frame&&w.document.fonts)w.document.fonts.ready.then(()=>w.__frame(t));else setTimeout(go,60)}catch(e){}};f.addEventListener('load',go);return f};
// ---------- linha do tempo (mesmo protocolo dos blocos 1 a 6)
// título: [[t, kicker, título], ...]; o primeiro é o do bloco anterior (primeiro quadro idêntico)
G.titles=L=>{const k=document.querySelector('.ttl .k'),h=document.querySelector('.ttl h2');
  return t=>{let i=0;L.forEach((e,j)=>{if(t>=e[0])i=j});const e=L[i];if(k.textContent!==e[1])k.textContent=e[1];if(h.textContent!==e[2])h.textContent=e[2];
    let o=1;L.forEach((e,j)=>{if(j)o=Math.min(o,clamp(Math.abs(t-e[0])/.22))});k.style.opacity=.75*o;h.style.opacity=o}};
G.run=({stops,narr=[],frame,titles})=>{
  const DUR=stops[stops.length-1],wrap=$('wrap'),cap=$('cap'),TT=titles?G.titles(titles):null;
  let t0=0,paused=true,tN=0,si=0,started=false;
  const fit=()=>{wrap.style.transform=`scale(${Math.min(innerWidth/1600,innerHeight/900)})`};addEventListener('resize',fit);fit();
  const draw=t=>{if(TT)TT(t);
    frame(t);let k=stops.findIndex(s=>t<=s+1e-4);if(k<0)k=stops.length-1;const s=narr[k]||'';if(cap.textContent!==s)cap.textContent=s};
  const loop=now=>{if(!paused){tN=(now-t0)/1000;if(tN>=stops[si]){tN=stops[si];paused=true;parent.postMessage({step:si+1,of:stops.length},'*')}}draw(tN);requestAnimationFrame(loop)};
  const go=()=>{if(!started){started=true;paused=false;t0=performance.now();return}
    if(paused){if(tN>=DUR){tN=0;si=0}else if(tN>=stops[si]&&si<stops.length-1)si++;paused=false;t0=performance.now()-tN*1000}};
  addEventListener('message',e=>{if(e.data==='play')document.fonts.ready.then(go);if(e.data==='cap')document.body.classList.toggle('cap-on')});
  addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='l')document.body.classList.toggle('cap-on');if(k==='g')grid();
    if(parent===window&&['arrowright',' ','enter','pagedown'].includes(k)){e.preventDefault();go()}});
  if(parent===window)addEventListener('click',go);
  document.fonts.ready.then(()=>{fit();requestAnimationFrame(loop)});
  window.__frame=t=>{paused=true;started=true;tN=t;draw(t)};
};
})();
