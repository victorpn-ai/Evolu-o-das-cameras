;(function(){
"use strict";
/* ===== Cena 3D: retrato (pessoa low-poly a 2,5 m num parque; folhagem e luzinhas a 8-30 m viram bokeh) =====
   Mundo: câmera fixa em (0, 1,5, 0) olhando para -Z; pessoa em (0, 0, -2,5) de frente para a câmera. */
var E=window.CENAS3D;if(!E)return;
var CAM=[0,1.5,0],ZP=-2.5,OLHO={x:.033,y:1.585};
var PI=Math.PI;
function ambiente(){return{
 sol:{dir:[-.5,.27,-.82],cor:"#ffcf8f",inten:1.5},
 fill:{dir:[.5,.45,.75],cor:"#fff1dc",inten:.55},
 hemi:{ceu:"#bdd0ea",chao:"#a39060",inten:.62},
 ceu:{topo:"#7ea6d6",meio:"#cddbe4",horizonte:"#fbe2b4",solRaio:1.8,brilho:1.2,chao:"#b9a678"},
 nevoa:{cor:"#f1dcb8",dens:.006},
 sombra:{centro:[0,0,-7],raio:20,normalBias:.03}}}
var V=["#7fae5a","#9cc26a","#5e9a55","#c8d77a","#3f7a4e","#b0cf6c","#6fa860"],TR="#6d4c3a";
function construir(ctx){
 var T=ctx.T,U=ctx.util,r=ctx.rng(777),sc=ctx.cena,pick=function(a){return a[(r()*a.length)|0]};
 var ico1=ctx.prim("ico",1),ico2=ctx.prim("ico",2),ico0=ctx.prim("ico",0),cil=ctx.prim("cil",8),tro=ctx.prim("tronco",8,.8),cubo=ctx.prim("cubo"),cone=ctx.prim("cone",6),oct=ctx.prim("octa");
 /* --- chão: gramado com trilha curva --- */
 var camB=function(z){return Math.sin(z*.11)*1.3+Math.sin(z*.04)*2},camX=function(z){return camB(z)-camB(ZP)};
 var chao=ctx.lote(1);
 chao.grade(-45,8,45,-60,45,34,function(x,z){return .08*(U.fbm(x*.2,z*.2,3,2)-.5)+Math.max(0,(Math.abs(x)-12)*.015)},function(x,y,z,ny){var d=Math.abs(x-camX(z));
  if(d<1.25)return U.ruido(x*3,z*3,4)>.5?"#f0dfb8":"#e8d4aa";if(d<1.7)return "#b9c47a";return pick(["#a3c46f","#98bb68","#b0cd78","#8fb463"])},{jit:.55,face:.04});
 sc.add(chao.malha());
 /* --- árvores em arco, moita e muro de folhagem ao fundo --- */
 var ar=ctx.lote(2),moitas=ctx.lote(3);
 function arvore(L,x,z,h,folha){var cx=camX(z)*0;L.add(tro,{p:[x,0,z],s:[h*.032,h*.55,h*.032]},TR,{vari:.02,ao:.3});
  for(var k=0;k<5;k++){var a=r()*6.283,rr=h*.12*r(),s=h*(.15+r()*.09);L.add(ico1,{p:[x+Math.cos(a)*rr,h*(.62+k*.1+r()*.05),z+Math.sin(a)*rr],r:[r(),r()*6,0],s:[s,s*.85,s]},folha?folha[k%folha.length]:pick(V),{jit:.2,face:.05,ao:.22})}}
 for(var i=0;i<34;i++){var an=(-112+224*(i+r()*.8)/34)*PI/180,rad=9+r()*9,x=Math.sin(an)*rad,z=-Math.cos(an)*rad;if(Math.abs(x-camX(z))<2.6&&z>-20)continue;arvore(ar,x,z,5+r()*4)}
 for(i=0;i<260;i++){an=(-120+240*r())*PI/180;rad=15+r()*20;var bx=Math.sin(an)*rad,bz=-Math.cos(an)*rad,bs=1.1+r()*2.6;ar.add(ico1,{p:[bx,bs*.6+r()*6.5,bz],r:[r(),r()*6,0],s:[bs,bs*.8,bs]},pick(V),{jit:.2,face:.06,ao:.25})}
 for(i=0;i<46;i++){an=(-115+230*r())*PI/180;rad=7+r()*9;bx=Math.sin(an)*rad;bz=-Math.cos(an)*rad;if(Math.abs(bx)<3.4||Math.abs(bx-camX(bz))<2.2)continue;bs=.4+r()*.5;moitas.add(ico1,{p:[bx,bs*.5,bz],r:[r(),r()*6,0],s:[bs*1.3,bs*.8,bs*1.1]},pick(V),{jit:.18,face:.06,ao:.35})}
 /* flores no gramado */
 for(i=0;i<170;i++){var fx=(r()-.5)*20,fz=-1-r()*18;if(Math.abs(fx-camX(fz))<1.9||Math.hypot(fx,fz-ZP)<.7)continue;moitas.add(oct,{p:[fx,.07,fz],r:[0,r()*6,0],s:[.05,.025,.05]},pick(["#ffd54a","#fff4e0","#ff9fb2","#c9a8ff"]),{vari:.02})}
 sc.add(ar.malha({sombra:true}));sc.add(moitas.malha());
 /* banco e postes */
 var ob=ctx.lote(4),bx0=-2.7+camX(-6)*.0,bz0=-6.4;
 ob.add(cubo,{p:[bx0,.42,bz0],s:[1.5,.06,.45]},"#b7835a",{vari:.02});ob.add(cubo,{p:[bx0,.72,bz0-.24],r:[-.15,0,0],s:[1.5,.4,.05]},"#b7835a",{vari:.02});
 [-.65,.65].forEach(function(o){ob.add(cubo,{p:[bx0+o,0,bz0],s:[.06,.45,.4]},"#4a4a52",{vari:0})});
 var lampadas=[],lamp=function(x,z,h){ob.add(cil,{p:[x,0,z],s:[.045,h,.045]},"#3d3f48",{vari:0});ob.add(cil,{p:[x,h,z],s:[.12,.05,.12]},"#3d3f48",{vari:0});lampadas.push([x,h+.14,z,.11,9])};
 lamp(-4.4,-9.5,3.2);lamp(5.2,-13.5,3.6);lamp(-8.5,-17,3.6);lamp(10,-21,4);lamp(2.4,-26,4);
 sc.add(ob.malha());
 /* --- luzes: lâmpadas e varais (emissivas, HDR: viram discos de bokeh) --- */
 for(i=0;i<5;i++){var x0=-16+i*7+r()*3,z0=-15-r()*12,x1=x0+8+r()*3,z1=z0-1-r()*3,hh=3.4+r()*1.2,n=12;for(var k=0;k<=n;k++){var u=k/n;lampadas.push([x0+(x1-x0)*u,hh-.9*Math.sin(u*PI)*1.0,z0+(z1-z0)*u,.05+r()*.025,5+r()*4])}}
 for(i=0;i<46;i++){an=(-95+190*r())*PI/180;rad=9+r()*20;lampadas.push([Math.sin(an)*rad,1.4+r()*4.2,-Math.cos(an)*rad,.05+r()*.05,5+r()*5])}
 for(i=0;i<34;i++)lampadas.push([(r()-.5)*11,.9+r()*3.3,-(9+r()*13),.05+r()*.05,5+r()*5]);
 for(i=0;i<2;i++){var xa=-6+i*3,za=-8.5-i*2.2,n2=14;for(k=0;k<=n2;k++){var u2=k/n2;lampadas.push([xa+u2*9,2.9-.7*Math.sin(u2*PI)+i*.3,za-u2*1.5,.04,7])}}
 var k;var lg=new T.SphereGeometry(1,6,4);ctx._geos.push(lg);
 var cols=["#ffe2a8","#fff4d8","#ffc98a","#ffe9b8"],mats={};
 lampadas.forEach(function(L,k){var c=cols[k%4],M=mats[c+L[4]|0]||(mats[c+L[4]|0]=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(L[4]),fog:false}));var m=new T.Mesh(lg,M);m.position.set(L[0],L[1],L[2]);m.scale.setScalar(L[3]);sc.add(m)});
 /* folhagem de primeiro plano, bem perto (borrada: dá profundidade) */
 var fp=ctx.lote(5);
 [[-.95,2.05,-1.1,.5],[-.62,2.4,-1.6,.55],[.95,2.2,-1.3,.5],[1.3,1.7,-1.5,.55],[-1.5,.5,-1.4,.5],[1.55,.55,-1.7,.55],[.55,2.55,-1.9,.5]].forEach(function(b){for(var k=0;k<4;k++)fp.add(ico1,{p:[b[0]+(r()-.5)*.5,b[1]+(r()-.5)*.35,b[2]-r()*.35],r:[r(),r()*6,0],s:[b[3]*(.5+r()*.6),b[3]*.38,b[3]*.5]},pick(V),{jit:.2,face:.05})});
 sc.add(fp.malha({sombra:false}));
 /* --- a pessoa --- */
 var P=ctx.lote(9),pele="#eeb897",peleS="#dca07e",cab=["#6f4126","#7f4d2c","#5b331e","#93603a"],X=0,Z=ZP;
 var headC=[X,1.6,Z],hx=.082,hy=.106,hz=.092;
 function superf(x,y){var u=x/hx,v=(y-headC[1])/hy,q=1-u*u-v*v;return q>0?Z+Math.sqrt(q)*hz:Z}
 /* pernas, sapatos, tronco, pescoço, braços */
 var SW="#ee775f",SW2="#e8705a";
 [-1,1].forEach(function(s){P.add(cil,{p:[X+s*.095,.09,Z],s:[.07,.9,.07]},"#3f567c",{vari:0,face:.015});P.add(cubo,{p:[X+s*.095,0,Z+.04],s:[.1,.09,.26]},"#f1ece0",{vari:0});
  P.add(cil,{p:[X+s*.218,1.12,Z],r:[0,0,s*.06],s:[.05,.29,.05]},SW2,{vari:0,face:.025});
  P.add(cil,{p:[X+s*.224,1.12,Z],r:[PI-.5,0,0],s:[.043,.28,.043]},SW2,{vari:0,face:.025});
  P.add(cil,{p:[X+s*.224,.89,Z+.125],r:[PI-.5,0,0],s:[.047,.035,.047]},"#f3e3c3",{vari:0});
  P.add(ico1,{p:[X+s*.224,.855,Z+.15],s:[.04,.045,.045]},pele,{vari:0,face:.02});
  P.add(ico1,{p:[X+s*.198,1.392,Z],s:[.07,.065,.065]},SW,{vari:0,face:.02})});
 P.add(ctx.prim("tronco",8,1.3),{p:[X,.96,Z],s:[.15,.46,.095]},SW,{vari:0,face:.02,ao:.25});
 P.add(cil,{p:[X,.93,Z],s:[.172,.035,.106]},"#f3e3c3",{vari:0,face:.01});
 P.add(ico2,{p:[X,1.395,Z],s:[.195,.068,.11]},SW,{vari:0,face:.02});
 P.add(cil,{p:[X,1.38,Z],s:[.045,.14,.045]},peleS,{vari:0});
 P.add(cil,{p:[X,1.425,Z],s:[.09,.065,.09]},"#f3e3c3",{vari:0,face:.03});[-1,1].forEach(function(q){P.add(ico1,{p:[X+q*.045,1.44,Z+.07],s:[.055,.04,.045]},q>0?"#f3e3c3":"#e9d6b0",{vari:0,face:.03})});
 /* cabeça, orelhas, bochechas */
 P.add(ico2,{p:headC,r:[0,.3,0],s:[hx,hy,hz]},pele,{vari:0,face:.012});
 [-1,1].forEach(function(s){P.add(ico1,{p:[X+s*.083,1.595,Z-.005],s:[.012,.026,.02]},peleS,{vari:0});P.add(ico0,{p:[X+s*.048,1.545,superf(X+s*.048,1.545)-.004],s:[.021,.013,.008]},"#f29b8c",{vari:0,face:.01})});
 /* olhos (brancos + íris + brilho), sobrancelhas, nariz, boca */
 [-1,1].forEach(function(s){var ex=X+s*.033,ey=OLHO.y,ez=superf(ex,ey);if(s>0)ex=OLHO.x;ez=superf(ex,ey);
  P.add(ico1,{p:[ex,ey,ez-.001],s:[.0145,.0105,.008]},"#fbf6ee",{vari:0,face:0});P.add(ico1,{p:[ex,ey-.0005,ez+.0038],s:[.0085,.0085,.0042]},"#3b5a3a",{vari:0,face:0});
  P.add(ico0,{p:[ex,ey-.0005,ez+.0078],s:[.0043,.0043,.002]},"#0d0d10",{vari:0,face:0});P.add(ico0,{p:[ex+.0035,ey+.0035,ez+.0088],s:[.0022,.0022,.0014]},"#ffffff",{vari:0,face:0});
  P.add(cubo,{p:[ex,ey+.0165,ez+.0005],r:[0,0,s*.12],s:[.022,.0035,.006]},"#3a2314",{vari:0,face:0});
  P.add(cubo,{p:[ex,ey+.034,ez-.002],r:[0,0,s*.18],s:[.03,.005,.008]},cab[2],{vari:0,face:0})});
 P.add(cone,{p:[X,1.571,superf(X,1.56)-.004],r:[1.2,0,0],s:[.0105,.03,.0105]},peleS,{vari:0,face:.01});
 P.add(cubo,{p:[X,1.535,superf(X,1.535)-.002],s:[.034,.0045,.006]},"#c4574c",{vari:0,face:0});
 /* cabelo: massa atrás, franja e mechas */
 P.add(ico2,{p:[X,1.585,Z-.068],r:[0,.2,0],s:[.116,.13,.1]},cab[0],{jit:.012,face:.05,ao:.1});
 P.add(ico2,{p:[X,1.66,Z-.012],r:[0,.2,0],s:[.1,.07,.1]},cab[3],{jit:.012,face:.05});
 for(i=0;i<7;i++){var fx2=-.075+i*.025;P.add(ico0,{p:[X+fx2,1.684-Math.abs(fx2)*.2,Z+.05-Math.abs(fx2)*.2],r:[r()*.5,r()*6,r()*.5],s:[.03,.018,.03]},pick(cab),{vari:0,face:.03})}
 [-1,1].forEach(function(s){P.add(cone,{p:[X+s*.093,1.665,Z+.004],r:[PI,0,s*.06],s:[.026,.15,.03]},cab[1],{vari:0,face:.04})});
 sc.add(P.malha());
 return{}}

E.registrar3d("retrato",{
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 alvoPos:function(){return{x:OLHO.x,y:OLHO.y-CAM[1],z:-ZP}}
});
})();
