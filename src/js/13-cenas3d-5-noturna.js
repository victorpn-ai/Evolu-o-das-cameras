;(function(){
"use strict";
/* ===== Cena 3D: noturna (a mesma rua à noite: asfalto molhado com reflexos, letreiro de neon "BAR 24H" a 24 m na fachada do fundo,
   postes, faróis, varais de lâmpadas e janelas acesas = muitos pontos emissivos que viram bokeh). Gerador comum em 13-cenas3d-4a-cidade.js.
   Mundo: câmera fixa em (0, 1,6, 0) olhando para -Z; a avenida termina num T em z = -24, onde fica a fachada do bar (letreiro centrado em x = 3, y = 3,8). ===== */
var E=window.CENAS3D;if(!E)return;
var PI=Math.PI,CAM=[0,1.6,0],ZP=-9.5,ZC0=-14.4,ZC1=-21.6,ZF=ZC1-2.4;
var FA=["#7d7a96","#8a6f7a","#6f8294","#9a8a78","#74808f","#85758f","#8f7f6a"],NOMES=["PIZZA","HOTEL","LIVROS","CINEMA","BAR","DISCOS","FLORES","PADARIA"],VERDES=["#4f7f4a","#5e8f55","#3f6f4f","#6f9a52"];
function ambiente(){return{
 sol:{dir:[-.35,.55,.75],cor:"#8fa8e6",inten:.34},
 fill:{dir:[.3,.35,.85],cor:"#ffa868",inten:.14},
 hemi:{ceu:"#2e3d78",chao:"#241f30",inten:.3},
 ceu:{topo:"#070d2a",meio:"#142048",horizonte:"#463a66",solRaio:.01,brilho:0,chao:"#14122a"},
 nevoa:{cor:"#1d1f40",dens:.004},
 sombra:{centro:[0,0,-12],raio:42,normalBias:.03}}}
function construir(ctx){
 var K=window.CIDADE3D,T=ctx.T,k=K.kit(ctx,520,true),r=k.r,g=k.g,sc=ctx.cena,C=k.C,J=k.J,L=k.L,cor=K.cor;
 var OF={pal:FA,nomes:NOMES,roofC:["#5a4650","#4a4658","#55485a"],lojasAte:-120};
 function lu(x,y,z,rad,hex,v){L.add(g.esf,{p:[x,y,z],s:rad},cor(hex,v),{vari:0,face:0})}
 K.rua(k,{zc0:ZC0,zc1:ZC1,zp:ZP,fim:ZC1,molhado:true});
 [1,-1].forEach(function(l){K.fila(k,l,28,ZC0+2.4,OF)});
 /* fachada do fundo (T): fileira de lojas; o bar com o letreiro no centro */
 function topo(x,dir,nomes,fixo){var w=fixo||(9+r()*5),cx=x+dir*w/2,o={cx:cx,cz:ZF-7,sx:w,sz:14,h:9+r()*4,cor:k.pick(FA),f:["F"],H0:4,loja:[{f:"F",nomes:nomes}]};K.predio(k,o);return o}
 var farm=topo(-1.5,-1,["FARMACIA"],10),f0=K.frame(farm,"F");
 K.lbox(k,J,f0,farm.cx,.3,5.0,1.5,.38,.1,cor("#46ff9a",3.2));K.lbox(k,J,f0,farm.cx,.3,4.43,.38,1.5,.1,cor("#46ff9a",3.2));
 for(var x=-1.5-10,i=0;x>-46;i++){var o=topo(x,-1,NOMES.slice(i%5));x-=o.sx}
 for(x=8.5,i=0;x<46;i++){o=topo(x,1,NOMES.slice((i+2)%6));x+=o.sx}
 var bar={cx:3.5,cz:ZF-7,sx:10,sz:14,h:10.6,cor:"#6f6a88",f:["F"],H0:4.2},fB=K.frame(bar,"F");
 K.predio(k,bar);K.loja(k,fB,-1.2,7.2,{nome:"",aw:"#8a2a3a",vit:"#ffbf70",vitI:1.35});
 K.lbox(k,C,fB,3,.2,2.85,4.8,1.95,.35,"#1a1020",{vari:0,face:0});
 var rosa="#ff4fa5",ciano="#4dd2ff",menta="#30ffc0";
 K.texto(k,J,"BAR",fB,2.0,.42,3.4,1.0,cor(rosa,3.4));K.texto(k,J,"24H",fB,4.45,.42,3.4,.62,cor(menta,3.2));
 K.lbox(k,J,fB,3,.4,3.08,4.3,.06,.04,cor(ciano,3.6));
 [[3,4.55,4.5,.06],[3,2.93,4.5,.06]].forEach(function(b){K.lbox(k,J,fB,b[0],.4,b[1],b[2],b[3],.04,cor(rosa,2.6))});
 [.78,5.22].forEach(function(t){K.lbox(k,J,fB,t,.4,2.93,.06,1.7,.04,cor(rosa,2.6))});
 /* mesas e banquinhos na calçada do bar */
 [[0.8,-22.9],[5.6,-22.9]].forEach(function(m){C.add(g.cil,{p:[m[0],.15,m[1]],s:[.35,.7,.35]},"#3a3040",{vari:0});C.add(g.cil,{p:[m[0],.85,m[1]],s:[.5,.05,.5]},"#c9b890",{vari:0})});
 /* postes e semáforos */
 [[4.95,-1.5,1],[4.95,-9.5,1],[-4.95,-5,-1],[-4.95,-12.5,-1],[9,-13.2,1],[-9,-13.2,-1],[-9,-22.8,-1],[11,-22.8,1]].forEach(function(p){K.poste(k,p[0],p[1],p[2],6.4)});
 K.semaforo(k,5.6,-12.2,1,[1.4,3.0],0);K.semaforo(k,-5.6,-22.8,-1,[1.4,3.0],2);
 [[-6,-3],[6,-6.5],[-6,-9],[6,-13]].forEach(function(p){K.arvore(k,p[0],p[1],4.4+r()*1.2,VERDES)});
 /* carros: faróis, lanternas e luzes de freio */
 [[1.35,-5.2,0,"#2c3a52"],[-1.35,-13.7,PI,"#6a2a30"],[-3.65,-26,0],[3.65,-12.5,0,"#3a3a46",0],[-2,-18.8,PI/2,"#d8d4cc"],[5.5,-16.5,-PI/2,"#a8402f"]].forEach(function(c){if(c[1]<-22)return;K.carro(k,{x:c[0],z:c[1],a:c[2],cor:c[3],lig:c[4]!==0})});
 K.pessoa(k,{x:5.8,z:-7.2,ry:.3,casaco:"#2a2f45",calca:"#25252c",pele:"#c88a60",cabelo:"#2a1a10",passo:.25});
 K.pessoa(k,{x:-5.9,z:-10.5,ry:PI-.3,casaco:"#4a2a3a",calca:"#25252c",pele:"#e0b48c",cabelo:"#5a3a22",passo:.25});
 /* varais de lâmpadas atravessando a rua */
 [[-10.5,5.6,.8,24,["#ffe2a8","#fff4d8"]],[-16.5,5.3,.7,26,["#ffc98a","#ffe9b8"]],[-5.5,6.2,.9,22,["#ffd9a0","#ffe2a8"]]].forEach(function(v){
  for(var q=0;q<=v[3];q++){var u=q/v[3];lu(-6.8+13.6*u,v[1]-v[2]*Math.sin(u*PI)*1.0+(r()-.5)*.05,v[0]+(r()-.5)*.1,.075,v[4][q%2],7+r()*3)}});
 /* tubos de neon verticais nas fachadas da avenida */
 [[-6.6,-7,5,rosa],[6.6,-8.5,4.2,ciano],[-6.6,-10,3.4,menta],[6.6,-5,5.6,"#ffb04a"],[-6.6,-4.2,4.2,ciano],[6.6,-11,3.4,rosa]].forEach(function(n){J.add(g.cubo,{p:[n[0],n[2],n[1]],s:[.14,1.9,.14]},cor(n[3],4),{vari:0,face:0});lu(n[0],n[2]+2.05,n[1],.09,n[3],8)});
 /* torres ao fundo com janelas e luzes de aviso, estrelas e lua */
 K.torres(k,{z0:-60,z1:-420,n:70,largura:230,cores:["#252a42","#2a2c48","#2f2a46","#202640"],hmin:35,hmax:110,acesas:.4});
 for(i=0;i<80;i++){var az=(r()*2-1)*2.3,el=(.14+r()*.95),ce=Math.cos(el);lu(Math.sin(az)*ce*3000,Math.sin(el)*3000,-Math.cos(az)*ce*3000,6+r()*5,r()<.3?"#ffd9b0":"#cfe0ff",8+r()*18)}
 lu(.3*3000,.55*3000,-.78*3000,70,"#e8eeff",2.4);
 var m=k.fim();
 /* asfalto molhado: plano translúcido sobre o reflexo da cidade */
 sc.add(ctx.agua({x0:-45,x1:45,z0:ZC1,z1:28,y:.01,cor:"#12141d",alpha:.66}));
 sc.add(ctx.espelhar(m.C,0,.8));
 [m.J,m.L].forEach(function(q){var e=new T.Mesh(q.geometry,new T.MeshBasicMaterial({vertexColors:true,fog:q.material.fog,color:new T.Color(.5,.5,.55)}));e.scale.y=-1;e.frustumCulled=false;sc.add(e)});
 return{}}
E.registrar3d("noturna",{
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 alvoPos:function(){return{x:3,y:2.2,z:24}}
});
})();
