;(function(){
"use strict";
/* ===== Cena 3D: urbana (rua de cidade na hora dourada; pedestre de casaco vermelho a 9,5 m numa faixa de pedestres, café de esquina ao fundo,
   carros parados, árvores, postes e semáforo; a rua foge para o fundo na névoa). Gerador comum em 13-cenas3d-4a-cidade.js.
   Mundo: câmera fixa em (0, 1,6, 0) olhando para -Z; avenida de 9,2 m (x -4,6..4,6), calçadas até |x| = 7, cruzamento em z -13,5..-20,5. ===== */
var E=window.CENAS3D;if(!E)return;
var PI=Math.PI,PI2=Math.PI/2,CAM=[0,1.6,0],ZP=-9.5,ZC0=-13.5,ZC1=-20.5;
var FAC=["#e9c9a0","#d98f7a","#c8d4b0","#a9bfca","#e6b866","#bba7c8","#f0dcbc","#c98f6a","#d9a69a","#9fb9a8"];
var NOMES=["PADARIA","LIVROS","FLORES","HOTEL","BAR","DISCOS","PIZZA","CINEMA"],VERDES=["#7fae5a","#9cc26a","#5e9a55","#b0cf6c","#6fa860"];
function ambiente(){return{
 sol:{dir:[.4,.38,.83],cor:"#ffc784",inten:1.4},
 hemi:{ceu:"#aac8f0",chao:"#b0936a",inten:.72},
 ceu:{topo:"#5a8fd0",meio:"#b6cde0",horizonte:"#f6dfb9",solRaio:2,brilho:1,chao:"#e8d6b4"},
 nevoa:{cor:"#f1dcbc",dens:.0032},
 sombra:{centro:[0,0,-20],raio:50,normalBias:.03}}}
function construir(ctx){
 var K=window.CIDADE3D,T=ctx.T,k=K.kit(ctx,310,false),r=k.r,g=k.g,sc=ctx.cena,C=k.C;
 var OF={pal:FAC,nomes:NOMES,roofC:["#b5604a","#a8553f","#8f5a48"]};
 K.rua(k,{zc0:ZC0,zc1:ZC1,zp:ZP,fim:null});
 /* quarteirões: direita (z 28..-11,1 | -22,9..-430) e esquerda */
 [1,-1].forEach(function(l){K.fila(k,l,28,ZC0+2.4,OF);});
 /* café de esquina (direita) e livraria (esquerda), de frente para a câmera na esquina do cruzamento */
 var cafe={cx:12.5,cz:ZC1-2.4-6,sx:11,sz:12,h:7.8,cor:"#f0dcbc",f:["R","F"],H0:4,tel:true,roofC:"#b5604a"};
 K.predio(k,cafe);
 var fF=K.frame(cafe,"F"),fR=K.frame(cafe,"R");
 K.loja(k,fF,7.5,14.3,{nome:"CAF\u00c9",aw:"#b3322a",txt:"#ffe08a",vit:"#f3dca8",placa:"#2a2430"});
 K.loja(k,fR,cafe.cz-5.5,cafe.cz+5.2,{nome:"CAF\u00c9",aw:"#b3322a",txt:"#ffe08a"});
 var lib={cx:-12.5,cz:ZC1-2.4-5,sx:11,sz:10,h:12.5,cor:"#a9bfca",f:["L","F"],H0:4};
 K.predio(k,lib);K.loja(k,K.frame(lib,"F"),-13.8,-7.6,{nome:"LIVROS",aw:"#2c6a8f"});
 K.fila(k,1,ZC1-2.4-12,-430,OF);K.fila(k,-1,ZC1-2.4-10,-430,OF);
 /* mesas do café na calçada: tampo + guarda-sol */
 [[9.2,-21.6],[12.4,-21.7],[11,-23.2]].forEach(function(m,i){if(m[1]<-22.8)return;C.add(g.cil,{p:[m[0],.15,m[1]],s:[.4,.74,.4]},"#4a3a2e",{vari:0});C.add(g.cil,{p:[m[0],.88,m[1]],s:[.55,.05,.55]},"#e8dcc4",{vari:0});
  [[-.7,0],[.7,0],[0,.7]].forEach(function(c){C.add(g.cubo,{p:[m[0]+c[0],.15,m[1]+c[1]],s:[.38,.45,.38]},i%2?"#2c6a8f":"#b3322a",{vari:.02})});
  C.add(g.cil,{p:[m[0],.15,m[1]],s:[.04,2.3,.04]},"#d8d0c0",{vari:0});C.add(g.cone,{p:[m[0],2.2,m[1]],s:[1.5,.5,1.5]},i%2?"#f2ead6":"#e0a23a",{vari:0,face:.02})});
 /* postes, árvores, semáforo, placas */
 [[-4.95,-3],[-4.95,-24],[-4.95,-48],[-4.95,-80],[-4.95,-120],[4.95,-30],[4.95,-60],[4.95,-95],[4.95,-140]].forEach(function(p){K.poste(k,p[0],p[1],p[0]>0?1:-1,6.4)});
 K.poste(k,4.95,-1.5,1,6.4);
 [[-6,-8],[-6,-30],[-6,-42],[-6,-56],[-6,-72],[-6,-90],[6,-5.5],[6,-26],[6,-38],[6,-52],[6,-68],[6,-86],[6,-105],[-6,-110]].forEach(function(p){K.arvore(k,p[0],p[1],4.4+r()*1.4,VERDES)});
 K.semaforo(k,5.6,-12.2,1,[1.4,3.0],0);K.semaforo(k,-5.6,-21.2,-1,[1.4,3.0],0);
 [[-5.2,-6.5,"P","#2a5aa8"],[5.2,-17,"P","#2a5aa8"]].forEach(function(s){C.add(g.cil,{p:[s[0],.15,s[1]],s:[.04,2.3,.04]},"#555a62",{vari:0});C.add(g.cil,{p:[s[0],2.1,s[1]],r:[PI2,0,0],s:[.3,.04,.3]},s[3],{vari:0});K.texto(k,C,s[2],{ry:0,pt:function(t,e){return[s[0]+t,s[1]+.07+e]}},0,0,2.0,.3,"#ffffff")});
 /* carros: estacionados e na avenida */
 [[-3.65,-5.8,PI,"#3b6ea5"],[-3.65,-27,PI,"#e0b13a"],[-3.65,-33.5,PI,"#d8d4cc"],[-3.65,-50,PI,"#a8402f"],[3.65,-30,0,"#6d7f5a"],[3.65,-45,0,"#2c3a52"],
  [1.35,-25,0,"#c63a32"],[1.35,-40,0,"#e8e2d4"],[1.35,-57,0,"#3b6ea5"],[-1.35,-30,PI,"#d8d4cc"],[-1.35,-47,PI,"#e0b13a"],[-1.35,-66,PI,"#2c3a52"]].forEach(function(c){K.carro(k,{x:c[0],z:c[1],a:c[2],cor:c[3]})});
 K.carro(k,{x:3.65,z:-4.6,a:0,cor:"#a9d0c0",van:true});
 /* pedestres */
 K.pessoa(k,{x:1.1,z:ZP,ry:.95,casaco:"#d0312b",calca:"#2d3140",pele:"#e0b48c",cabelo:"#3a2418",passo:.3,bolsa:"#6b4a2a",cache:"#f1e6c8"});
 K.pessoa(k,{x:-2.3,z:ZP+.4,ry:-1.2,casaco:"#3b6aa0",calca:"#3a3a40",pele:"#8a5a3a",cabelo:"#1a1410",passo:.3});
 K.pessoa(k,{x:5.8,z:-7,ry:.2,casaco:"#6a8a4a",calca:"#333844",pele:"#c88a60",cabelo:"#4a3020",passo:.25});
 K.pessoa(k,{x:-5.9,z:-11,ry:PI-.2,casaco:"#c98a2a",calca:"#2b2b30",pele:"#e0b48c",cabelo:"#5a3a22",passo:.25});
 K.pessoa(k,{x:8.6,z:-21.4,ry:-.4,casaco:"#5a4a7a",calca:"#2b2b30",pele:"#d9a07a",cabelo:"#2a1a10",passo:0});
 /* cones de obra no primeiro plano */
 [[-.9,-4.4],[-1.5,-5.0]].forEach(function(p){C.add(g.cubo,{p:[p[0],0,p[1]],s:[.4,.04,.4]},"#2b2b30",{vari:0});C.add(g.tro,{p:[p[0],.04,p[1]],s:[.19,.62,.19]},"#e8661e",{vari:.01});C.add(g.tro,{p:[p[0],.3,p[1]],s:[.14,.1,.14]},"#f2ead6",{vari:0})});
 /* torres ao fundo e nuvens */
 K.torres(k,{z0:-330,z1:-800,n:46,largura:800,cores:["#b8c3d2","#a7b4c6","#c4cad6","#9fb0c4"],hmin:50,hmax:120});
 k.fim();
 var nu=ctx.lote(900),nb=ctx.prim("ico",1);
 for(var i=0;i<12;i++){var nx=(r()-.5)*5200,nz=-(2600+r()*1600),ny=700+r()*700,ns=200+r()*220;for(var q=0;q<5;q++)nu.add(nb,{p:[nx+(q-2)*ns*.75,ny+(q%2)*ns*.12,nz+(r()-.5)*ns],r:[0,r()*6,0],s:[ns*(.7+r()*.5),ns*.28,ns*.55]},k.pick(["#fff3df","#ffe8cf","#fbeee0"]),{vari:0,face:.03,ao:.45})}
 sc.add(nu.malha({sombra:false,recebe:false,material:new T.MeshBasicMaterial({vertexColors:true,fog:false})}));
 return{}}

E.registrar3d("urbana",{
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 alvoPos:function(){return{x:1.1,y:-.7,z:9.5}}
});
})();
