;(function(){
"use strict";
/* ===== Cenas 3D: gerador de cidade compartilhado (urbana de dia e noturna) -> window.CIDADE3D =====
   Só funções; nada é construído aqui. As cenas chamam CIDADE3D dentro de construir(ctx), então a ordem de carregamento não importa.
   Convenções: câmera em (0,1.6,0) olhando para -Z; rua ao longo de Z; fachadas: "R" (prédio à direita, olha para -x), "L" (à esquerda, olha para +x),
   "F" (fachada de topo, olha para +z). Em cada fachada, t = coordenada tangente no sentido de leitura (esquerda->direita para quem olha). */
var T3=window.T3,PI=Math.PI,K=window.CIDADE3D={};
var FONT={A:"01110,10001,10001,11111,10001,10001,10001",B:"11110,10001,10001,11110,10001,10001,11110",C:"01110,10001,10000,10000,10000,10001,01110",D:"11110,10001,10001,10001,10001,10001,11110",
E:"11111,10000,10000,11110,10000,10000,11111",F:"11111,10000,10000,11110,10000,10000,10000",G:"01110,10001,10000,10111,10001,10001,01111",H:"10001,10001,10001,11111,10001,10001,10001",
I:"01110,00100,00100,00100,00100,00100,01110",J:"00111,00010,00010,00010,10010,10010,01100",K:"10001,10010,10100,11000,10100,10010,10001",L:"10000,10000,10000,10000,10000,10000,11111",M:"10001,11011,10101,10101,10001,10001,10001",
N:"10001,11001,10101,10011,10001,10001,10001",O:"01110,10001,10001,10001,10001,10001,01110",P:"11110,10001,10001,11110,10000,10000,10000",R:"11110,10001,10001,11110,10100,10010,10001",
S:"01111,10000,10000,01110,00001,00001,11110",T:"11111,00100,00100,00100,00100,00100,00100",U:"10001,10001,10001,10001,10001,10001,01110",V:"10001,10001,10001,10001,10001,01010,00100",
Z:"11111,00001,00010,00100,01000,10000,11111",
0:"01110,10001,10011,10101,11001,10001,01110",1:"00100,01100,00100,00100,00100,00100,01110",2:"01110,10001,00001,00010,00100,01000,11111",3:"11110,00001,00001,01110,00001,00001,11110",
4:"00010,00110,01010,10010,11111,00010,00010",5:"11111,10000,11110,00001,00001,10001,01110",6:"00110,01000,10000,11110,10001,10001,01110",7:"11111,00001,00010,00100,01000,01000,01000",
8:"01110,10001,10001,01110,10001,10001,01110",9:"01110,10001,10001,01111,00001,00010,01100","\u00c9":"11111,10000,10000,11110,10000,10000,11111","+":"00000,00100,00100,11111,00100,00100,00000"};
function cor(h,v){var c=new T3.Color(h);return v==null?c:c.multiplyScalar(v)}
K.cor=cor;
function claro(h,a){return new T3.Color(h).offsetHSL(0,0,a)}
K.claro=claro;
/* moldura da fachada: t = tangente (sentido de leitura); pt(t,e) -> [x,z] do ponto à distância e da parede */
function frame(o,f){
 if(f==="F")return{t0:o.cx-o.sx/2,t1:o.cx+o.sx/2,ry:0,pt:function(t,e){return[t,o.cz+o.sz/2+e]}};
 if(f==="R")return{t0:o.cz-o.sz/2,t1:o.cz+o.sz/2,ry:-PI/2,pt:function(t,e){return[o.cx-o.sx/2-e,t]}};
 return{t0:-(o.cz+o.sz/2),t1:-(o.cz-o.sz/2),ry:PI/2,pt:function(t,e){return[o.cx+o.sx/2+e,-t]}}}
K.frame=frame;
function gableGeo(T){var g=new T.BufferGeometry(),A=[-.5,0,.5,.5,0,.5,.5,1,0,-.5,0,.5,.5,1,0,-.5,1,0,.5,0,-.5,-.5,0,-.5,-.5,1,0,.5,0,-.5,-.5,1,0,.5,1,0,.5,0,.5,.5,0,-.5,.5,1,0,-.5,0,-.5,-.5,0,.5,-.5,1,0];
 g.setAttribute("position",new T.BufferAttribute(new Float32Array(A),3));return g}

/* ---------- kit: 3 lotes (corpo iluminado, acesos com névoa, pontos de luz HDR sem névoa) ---------- */
K.kit=function(ctx,seed,noite){
 var T=ctx.T,k={ctx:ctx,T:T,noite:!!noite,r:ctx.rng(seed),C:ctx.lote(seed+1),J:ctx.lote(seed+2),L:ctx.lote(seed+3),A:ctx.lote(seed+4)};
 k.g={cubo:ctx.prim("cubo"),cil:ctx.prim("cil",8),cil5:ctx.prim("cil",5),tro:ctx.prim("tronco",8,.7),ico1:ctx.prim("ico",1),ico0:ctx.prim("ico",0),esf:ctx.prim("esfera",6,4),cone:ctx.prim("cone",8)};
 k.quad=new T.PlaneGeometry(1,1);k.quad.translate(0,.5,0);ctx._geos.push(k.quad);
 k.gable=gableGeo(T);ctx._geos.push(k.gable);
 k.pick=function(a){return a[(k.r()*a.length)|0]};
 /* adiciona as malhas à cena; devolve {C,J,L} */
 k.fim=function(){var sc=ctx.cena,m={};
  m.C=k.C.malha({sombra:true,recebe:true});sc.add(m.C);m.A=k.A.malha({sombra:false,recebe:true});sc.add(m.A);
  m.J=k.J.malha({sombra:false,recebe:false,material:new T.MeshBasicMaterial({vertexColors:true})});sc.add(m.J);
  m.L=k.L.malha({sombra:false,recebe:false,material:new T.MeshBasicMaterial({vertexColors:true,fog:false})});sc.add(m.L);
  return m};
 return k};

/* caixa no referencial da fachada: centro tangente t, afastamento e (centro), base y, tamanhos (tangente, altura, normal) */
function lbox(k,L,f,t,e,y,sx,sy,sz,c,op,rx){var p=f.pt(t,e);L.add(k.g.cubo,{p:[p[0],y,p[1]],r:[rx||0,f.ry,0],s:[sx,sy,sz]},c,op||{vari:.01,face:.01})}
K.lbox=lbox;
function lquad(k,L,f,t,e,y,sx,sy,c){var p=f.pt(t,e);L.add(k.quad,{p:[p[0],y,p[1]],r:[0,f.ry,0],s:[sx,sy,1]},c,{vari:0,face:0})}
K.lquad=lquad;

/* texto em pixels (fonte 5x7): quads 2 triângulos por pixel */
K.texto=function(k,L,txt,f,t,e,y,h,c){
 var p=h/7,n=txt.length,w=n*6*p-p,x0=t-w/2;
 for(var i=0;i<n;i++){var gl=FONT[txt[i]];if(!gl)continue;var rows=gl.split(",");
  for(var j=0;j<7;j++)for(var q=0;q<5;q++)if(rows[j][q]==="1")lquad(k,L,f,x0+(i*6+q+.5)*p,e,y+(6-j)*p,p*1.05,p*1.05,c);
  if(txt[i]==="\u00c9")lquad(k,L,f,x0+(i*6+3.5)*p,e,y+7.4*p,p*1.05,p*1.05,c)}
 return w};

/* loja térrea: vitrine, batentes, toldo listrado, placa com nome. f=fachada, [ta,tb]=trecho. o:{nome,aw,txt,neon,vit} */
K.loja=function(k,f,ta,tb,o){
 var C=k.C,J=k.J,w=tb-ta,tc=(ta+tb)/2,n=k.noite,aw=o.aw||"#b3322a";
 lquad(k,C,f,tc,.02,.25,w-.9,2.5,o.vidro||(n?"#12151f":"#2b3a46"));
 if(n)lquad(k,J,f,tc,.05,.3,w-1.4,2.0,cor(o.vit||"#ff9d45",o.vitI||1.0));
 else lquad(k,C,f,tc,.05,.3,w-1.4,2.0,o.vit||"#e9cf9a");
 [ta+.35,tb-.35].forEach(function(t){lbox(k,C,f,t,.1,0,.4,2.9,.22,"#3a3a46",{vari:0,face:.01})});
 lbox(k,C,f,tc,.1,2.55,w-.1,.3,.22,"#3a3a46",{vari:0,face:.01});
 var ns=Math.max(4,Math.round((w-.8)/.65)),sw=(w-.8)/ns;
 for(var j=0;j<ns;j++)lbox(k,C,f,ta+.4+(j+.5)*sw,.75,2.55,sw*.98,.07,1.5,j%2?"#f2ead6":aw,{vari:0,face:.015},.38);
 if(n)for(var q=0;q*.9<w-1.2;q++){var bp=f.pt(ta+.6+q*.9,1.45);k.L.add(k.g.esf,{p:[bp[0],2.42,bp[1]],s:.055},cor(q%3?"#ffd9a0":"#ffb070",6),{vari:0,face:0})}
 lbox(k,C,f,tc,.18,3.1,w-.5,.95,.3,o.placa||(n?"#15121c":"#2a2430"),{vari:0,face:.01});
 var tx=o.nome||"",hh=Math.min(.62,(w-1.2)/(Math.max(1,tx.length)*6-1)*7);
 K.texto(k,n?J:C,tx,f,tc,.35,3.1+(.95-hh)/2,hh,n?cor(o.neon||"#ff5fa8",o.neonI||3):(o.txt||"#f6d778"))};

/* prédio: corpo + cornijas + janelas + pilastras + telhado. o:{cx,cz,sx,sz,h,cor,f:[fachadas],H0,pitch,tel,loja:[{f,nomes}]} */
K.predio=function(k,o){
 var r=k.r,g=k.g,C=k.C,J=k.J,n=k.noite,band=claro(o.cor,n?.05:.12),roof=o.roof||claro(o.cor,-.18),FH=o.FH||3.2;
 C.add(g.cubo,{p:[o.cx,0,o.cz],s:[o.sx,o.h,o.sz]},o.cor,{vari:.015,face:.012,ao:.1});
 if(o.tel){var rh=Math.min(Math.min(o.sx,o.sz)*.42,3.4);C.add(k.gable,{p:[o.cx,o.h,o.cz],r:[0,o.sz>o.sx?0:PI/2,0],s:o.sz>o.sx?[o.sx*1.06,rh,o.sz*1.04]:[o.sz*1.04,rh,o.sx*1.06]},o.roofC||"#b5604a",{vari:.01,face:.02})}
 else{C.add(g.cubo,{p:[o.cx,o.h,o.cz],s:[o.sx+.3,.4,o.sz+.3]},roof,{vari:.01,face:.01});
  for(var i=0,m=1+((r()*3)|0);i<m;i++){var bw=1.2+r()*1.8;C.add(g.cubo,{p:[o.cx+(r()-.5)*(o.sx-bw*1.5),o.h+.4,o.cz+(r()-.5)*(o.sz-bw*1.5)],s:[bw,.8+r()*1.4,bw*(.8+r()*.6)]},claro(roof,.05),{vari:.02})}}
 (o.f||[]).forEach(function(fc){var f=frame(o,fc),H0=o.H0||0,nf=Math.max(1,Math.floor((o.h-H0-.5)/FH)),pitch=o.pitch||(2.3+r()*.6),pal=o.vid||["#86aac4","#7799b4","#9dbdd2","#6c8ca6","#a8c3d4"];
  lbox(k,C,f,f.t0+.3,.05,0,.6,o.h,.1,band,{vari:0,face:.01});lbox(k,C,f,f.t1-.3,.05,0,.6,o.h,.1,band,{vari:0,face:.01});
  for(var j=0;j<nf;j++){var yb=H0+j*FH;if(j>0||H0)lbox(k,C,f,(f.t0+f.t1)/2,.07,yb-.06,f.t1-f.t0,.22,.14,band,{vari:0,face:.01});
   for(var t=f.t0+1.1;t+1.3<=f.t1-.9;t+=pitch){var tc=t+.6,on=r(),c;
    if(n){if(on<(o.luz==null?.38:o.luz)){var q=r();c=cor(q<.12?"#cfe3ff":q<.5?"#ffd48a":q<.8?"#ffe7b0":"#f2b868",1.5+r()*1.2);lquad(k,J,f,tc,.04,yb+.85,1.2,1.55,c);continue}c=r()<.5?"#141a2a":"#1a2236"}
    else c=on<.1?"#f2d79a":on<.2?"#e9dfca":on<.28?"#b9d3e2":pal[(r()*pal.length)|0];
    lquad(k,C,f,tc,.04,yb+.85,1.2,1.55,c)}}});
 /* lojas térreas */
 (o.loja||[]).forEach(function(lj){var f=frame(o,lj.f),nm=lj.nomes,i=0,t=f.t0+.6;while(t+4.6<f.t1-.4){var w=Math.min(f.t1-.4-t,5.4+r()*2.4);if(f.t1-.4-(t+w)<4.2)w=f.t1-.4-t;
   K.loja(k,f,t,t+w,{nome:nm[i%nm.length],aw:k.pick(lj.aw||["#b3322a","#2c6a8f","#d09a2a","#3a7a4a"]),neon:k.pick(lj.neon||["#ff5fa8","#4dd2ff","#ffd070","#7dffb5"])});t+=w+.2;i++}})};

/* carro (o:{x,z,a:guinada (0 = frente para -z; PI = frente para a câmera),cor,van,lig}) */
K.carro=function(k,o){
 var g=k.g,C=k.C,L=k.L,a=o.a||0,sa=Math.sin(a),ca=Math.cos(a),x=o.x,z=o.z,n=k.noite,vn=o.van;
 function P(lx,lz){return[x+lx*ca+lz*sa,z-lx*sa+lz*ca]}
 function bx(lx,y,lz,sx,sy,sz,c,op){var p=P(lx,lz);C.add(g.cubo,{p:[p[0],y,p[1]],r:[0,a,0],s:[sx,sy,sz]},c,op||{vari:.01,face:.01})}
 var len=vn?5.0:4.2,hf=len/2,cb=o.cor,gl=n?"#0d1018":"#1f2d3a";
 if(vn){bx(0,.35,0,2.0,1.9,len,cb,{vari:.01,face:.01,ao:.1});bx(0,1.55,-hf+.5,1.8,.55,.9,gl);bx(0,.28,.0,1.9,.14,len+.06,"#2a2a30",{vari:0});bx(-.45,1.05,hf+.005,.7,.75,.04,gl,{vari:0});bx(.45,1.05,hf+.005,.7,.75,.04,gl,{vari:0});bx(0,.35,hf+.005,1.9,.06,.05,"#2a2a30",{vari:0})}
 else{bx(0,.3,0,1.8,.62,len,cb,{vari:.01,face:.012,ao:.1});bx(0,.92,.3,1.64,.5,2.1,gl,{vari:0,face:.02});bx(0,1.4,.3,1.5,.08,1.7,cb);
  bx(0,.2,-hf,1.74,.2,.12,"#2b2b32",{vari:0});bx(0,.2,hf,1.74,.2,.12,"#2b2b32",{vari:0})}
 [[-1,-1.3],[1,-1.3],[-1,1.3],[1,1.3]].forEach(function(w){var p=P(w[0]*.93,w[1]*(vn?1.1:1));C.add(g.cil,{p:[p[0],.33,p[1]],r:[0,a,w[0]>0?PI/2:-PI/2],s:[.33,.24,.33]},"#1b1b21",{vari:0,face:0})});
 var ly=vn?.9:.62,lx=.62,sp=function(lz,c,v,rr){[-1,1].forEach(function(s){var p=P(s*lx,lz);L.add(g.esf,{p:[p[0],ly,p[1]],s:rr},cor(c,v),{vari:0,face:0})})};
 [[-hf-.02,"#fff1d0",n?14:3],[hf+.02,"#ff2a18",n?8:1.6]].forEach(function(q,i){var p0=q[0];
  if(n){if(o.lig!==false)sp(p0,q[1],q[2],i?.1:.13)}
  else [-1,1].forEach(function(s){bx(s*lx,ly-.07,p0,.36,.14,.06,i?"#a8261c":"#f2ead2",{vari:0,face:0})})})};

/* poste de luz (lado +1 = poste à direita, braço para -x) */
K.poste=function(k,x,z,lado,h){
 var g=k.g,C=k.C,n=k.noite;h=h||6.2;
 C.add(g.cil,{p:[x,0,z],s:[.07,h,.07]},"#33363f",{vari:0});C.add(g.cil,{p:[x,0,z],s:[.14,.5,.14]},"#2b2d36",{vari:0});
 C.add(g.cubo,{p:[x-lado*.6,h,z],s:[1.3,.08,.08]},"#33363f",{vari:0});
 C.add(g.cubo,{p:[x-lado*1.2,h-.1,z],s:[.55,.12,.26]},"#2b2d36",{vari:0});
 if(n)k.L.add(k.g.esf,{p:[x-lado*1.2,h-.2,z],s:.2},cor("#ffc57a",11),{vari:0,face:0});
 else C.add(g.cubo,{p:[x-lado*1.2,h-.14,z],s:[.4,.05,.18]},"#f4ecd6",{vari:0})};

/* semáforo em mastro com braço (lado +1 = mastro à direita); lados: faces para +z; verm. ativo */
K.semaforo=function(k,x,z,lado,cabecas,ativo){
 var g=k.g,C=k.C,n=k.noite,h=5.4,cs=["#ff3a2a","#ffc02a","#3adf6a"];
 C.add(g.cil,{p:[x,0,z],s:[.09,h,.09]},"#2b2d36",{vari:0});C.add(g.cubo,{p:[x-lado*1.6,h-.1,z],s:[3.4,.1,.1]},"#2b2d36",{vari:0});
 cabecas.forEach(function(hx){var X=x-lado*hx;C.add(g.cubo,{p:[X,h-1.35,z],s:[.38,1.05,.3]},"#1d1f26",{vari:0});
  C.add(g.cubo,{p:[X,h-.3,z+.17],s:[.5,.04,.34]},"#1d1f26",{vari:0});
  for(var i=0;i<3;i++){var on=i===ativo,p=[X,h-.55-i*.3,z+.19];
   if(on&&n)k.L.add(g.esf,{p:p,s:.11},cor(cs[i],12),{vari:0,face:0});else C.add(g.esf,{p:p,s:.1},on?cs[i]:"#3a2a2a",{vari:0,face:0})}})};

/* árvore de calçada */
K.arvore=function(k,x,z,h,pal){
 var g=k.g,C=k.C,r=k.r;C.add(g.tro,{p:[x,0,z],s:[.11,h*.58,.11]},"#6d4c3a",{vari:.02,ao:.2});
 for(var i=0;i<5;i++){var a=r()*6.28,rr=h*.1*r(),s=h*(.17+r()*.07);C.add(g.ico1,{p:[x+Math.cos(a)*rr,h*(.62+i*.07),z+Math.sin(a)*rr],r:[r(),r()*6,0],s:[s,s*.85,s]},k.pick(pal),{jit:.18,face:.05,ao:.22})}};

/* pessoa low-poly (1,75 m). o:{x,z,ry (frente = +z local),casaco,calca,pele,cabelo,passo,esc (escala)} */
K.pessoa=function(k,o){
 var g=k.g,C=k.C,a=o.ry||0,sa=Math.sin(a),ca=Math.cos(a),x=o.x,z=o.z,sc=o.esc||1,ps=o.passo==null?.35:o.passo;
 function P(lx,lz){return[x+(lx*ca+lz*sa)*sc,z+(-lx*sa+lz*ca)*sc]}
 function add(geo,lx,y,lz,s,c,r3,op){var p=P(lx,lz);C.add(geo,{p:[p[0],y*sc,p[1]],r:r3||[0,a,0],s:[s[0]*sc,s[1]*sc,s[2]*sc]},c,op||{vari:0,face:.015})}
 [-1,1].forEach(function(s){add(g.cil,s*.1,.9,s*ps*.25,[.075,.9,.075],o.calca,[PI+s*ps,a,0]);add(g.cubo,s*.1,0,.0+s*(-ps)*.45+.05,[.12,.08,.26],"#26262c",[0,a,0],{vari:0,face:0})});
 add(g.tro,0,.72,0,[.25,.8,.17],o.casaco,[0,a,0],{vari:0,face:.02,ao:.12});
 [-1,1].forEach(function(s){add(g.cil,s*.25,1.43,0,[.05,.62,.05],o.casaco,[PI-s*ps*1.1,a,0],{vari:0,face:.02});add(g.ico0,s*.25+(s*ps*0),.84,s*ps*.5,[.04,.04,.04],o.pele,[0,a,0],{vari:0,face:0})});
 add(g.cil,0,1.43,0,[.05,.1,.05],o.pele,[0,a,0],{vari:0});
 add(g.cil,0,1.42,0,[.13,.07,.11],o.cache||"#efe3c8",[0,a,0],{vari:0,face:.03});
 add(g.ico1,0,1.63,.01,[.1,.12,.105],o.pele,[0,a,0],{vari:0,face:.01});
 add(g.ico1,0,1.67,-.03,[.112,.118,.11],o.cabelo,[0,a,0],{vari:0,face:.03});
 if(o.bolsa)add(g.cubo,-.3,.85,.02,[.1,.3,.24],o.bolsa,[0,a,0],{vari:0,face:.02})};

/* chão da rua: asfalto (k.A), calçadas (k.C), meio-fio, faixas. o:{zc0,zc1 (cruzamento: bordas próxima/distante), fim (z final da avenida ou null), seco (sem asfalto: noite molhada)} */
K.rua=function(k,o){
 var r=k.r,C=k.C,A=k.A,n=k.noite,asf=n?["#2a2c37","#30323e","#262833"]:["#706a72","#68646e","#767178","#645f6a"],cal=n?["#4a4658","#444052","#504b5e"]:["#d8cdb8","#cfc4ae","#e0d6c2","#c8bda6"];
 var zc0=o.zc0,zc1=o.zc1,fim=o.fim,ze=fim==null?-440:fim,E=45;
 function asfalto(x0,z0,x1,z1,nx,nz){if(o.molhado)return;A.grade(x0,z0,x1,z1,nx,nz,function(){return 0},function(){return k.pick(asf)},{face:.02})}
 function calcada(x0,z0,x1,z1){var nz=Math.max(1,Math.round(Math.abs(z1-z0)/2.5)),nx=Math.max(1,Math.round(Math.abs(x1-x0)/1.6));C.grade(x0,z0,x1,z1,nx,nz,function(){return .15},function(){return k.pick(cal)},{face:.025})}
 /* asfalto: avenida (perto/longe) + cruzamento */
 asfalto(-4.6,28,4.6,zc0,4,Math.round((28-zc0)/2));asfalto(-E,zc0,E,zc1,18,3);
 if(fim==null){asfalto(-4.6,zc1,4.6,-80,3,Math.round(Math.abs(-80-zc1)/2.5));asfalto(-4.6,-80,4.6,ze,2,35)}
 /* calçadas */
 [-1,1].forEach(function(s){var xa=s*4.6,xb=s*7;
  calcada(xa,28,xb,zc0);if(fim==null)calcada(xa,zc1,xb,ze);
  calcada(s*7,zc0,s*E,zc0+2.4);calcada(s*7,zc1-2.4,s*E,zc1);
  /* meio-fio */
  C.add(k.g.cubo,{p:[s*4.55,0,(28+zc0)/2],s:[.14,.15,28-zc0]},"#b9ae9b",{vari:0,face:.01});
  if(fim==null)C.add(k.g.cubo,{p:[s*4.55,0,(zc1+ze)/2],s:[.14,.15,zc1-ze]},"#b9ae9b",{vari:0,face:.01})});
 if(fim!=null)calcada(-7,zc1-2.4,7,zc1);
 /* ladrilho do chão sob os quarteirões e horizonte */
 if(!o.molhado)C.add(k.g.cubo,{p:[0,-.4,-200],s:[900,.37,900]},n?"#2a2833":"#a39b8a",{vari:0,face:0});
 /* faixas: eixo tracejado, faixa de pedestres, linhas de retenção */
 var lc=n?"#c9c3a8":"#e8cf6a",lb=n?"#c8c8c8":"#f4f0e4";
 for(var z=24;z>zc0+1;z-=6)if(z<-6.5||z>-12)A.add(k.g.cubo,{p:[0,0,z-1.2],s:[.14,.04,2.4]},lc,{vari:0,face:0});
 if(fim==null)for(z=zc1-3;z>ze+6;z-=(z>-100?6:14))A.add(k.g.cubo,{p:[0,0,z],s:[.14,.04,2.4+(z>-100?0:6)]},lc,{vari:0,face:0});
 for(var i=-4;i<=4;i++)A.add(k.g.cubo,{p:[i*1.0,0,o.zp],s:[.52,.04,2.3]},lb,{vari:0,face:0});
 A.add(k.g.cubo,{p:[2.3,0,o.zp+1.65],s:[4.4,.04,.35]},lb,{vari:0,face:0});A.add(k.g.cubo,{p:[-2.3,0,o.zp-1.65],s:[4.4,.04,.35]},lb,{vari:0,face:0});
};


/* fila de prédios ao longo da avenida (lado +1 direita / -1 esquerda), de z0 até z1. o:{pal,nomes,roofC,lojasAte} */
K.fila=function(k,lado,z0,z1,o){
 var r=k.r,z=z0,fc=lado>0?"R":"L";
 while(z>z1+6){var w=Math.min(8+r()*5.5,z-z1);if(z-w-z1<6)w=z-z1;
  var h,cz=z-w/2,vis=cz<1;
  if(!vis)h=4;else if(cz>-12)h=lado>0?8+r()*1.5:10+r()*6;else h=12+r()*14+(cz<-100?r()*10:0);
  var lj=vis&&cz>(o.lojasAte||-150);
  K.predio(k,{cx:lado*12.5,cz:cz,sx:11,sz:w,h:h,cor:k.pick(o.pal),f:vis?[fc]:[],H0:lj?4:0,tel:vis&&h<13&&r()<.3,roofC:k.pick(o.roofC),
   loja:lj?[{f:fc,nomes:o.nomes.slice((r()*4)|0)}]:null});
  z-=w}};

/* skyline de torres distantes (caixas com janelas esparsas). o:{z0,z1,n,cores,acesas} */
K.torres=function(k,o){
 var r=k.r,C=k.C,J=k.J,n=k.noite;
 for(var i=0;i<o.n;i++){var cx=-(o.largura||500)+(o.largura||500)*2*(i+r()*.8)/o.n,cz=o.z0+(o.z1-o.z0)*r(),sx=18+r()*22,sz=18+r()*20,h=(o.hmin||40)+r()*(o.hmax||110);
  var cc=k.pick(o.cores);C.add(k.g.cubo,{p:[cx,0,cz],s:[sx,h,sz]},cc,{vari:.02,face:.015});C.add(k.g.cubo,{p:[cx,h,cz],s:[sx*.6,h*.08,sz*.6]},claro(cc,-.06),{vari:0});
  if(n){var fz=cz+sz/2+.05;for(var y=4;y<h-3;y+=4.2)for(var x=cx-sx/2+2.2;x<cx+sx/2-2.2;x+=4.4)if(r()<(o.acesas||.35))J.add(k.quad,{p:[x,y,fz],s:[2,2.4,1]},cor(r()<.2?"#cfe3ff":"#ffd48a",1.3+r()*1.2),{vari:0,face:0});
   if(r()<.3)k.L.add(k.g.esf,{p:[cx,h+h*.08+.8,cz],s:1.2},cor("#ff3322",9),{vari:0,face:0})}}};
})();
