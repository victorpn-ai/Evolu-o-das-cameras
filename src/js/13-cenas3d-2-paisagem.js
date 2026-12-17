;(function(){
"use strict";
/* ===== Cena 3D: paisagem (diorama low-poly: marco de pedras a 3 m, lago espelhado, ilhas, floresta e montanhas em camadas) =====
   Mundo: câmera fixa em (0, 0,7, 0) olhando para -Z; água em y = -0,6. */
var E=window.CENAS3D;if(!E)return;
var YW=-0.6,CAM=[0,.7,0];
var SOL={dia:{dir:[-.2825,.6157,-.7357],cor:"#ffe0a8",inten:1.15},pordosol:{dir:[-.36,.17,-.92],cor:"#ff9a58",inten:1.15}};
function ambiente(v){var d=v!=="pordosol";return{
 sol:SOL[d?"dia":"pordosol"],
 hemi:d?{ceu:"#b4cdf0",chao:"#9d8a68",inten:.82}:{ceu:"#b496b8",chao:"#a07a66",inten:.85},
 ceu:d?{topo:"#4a86cf",meio:"#8fbbe4",horizonte:"#f6e6cc",solRaio:1.5,brilho:.9,chao:"#d9cdb8",espelho:true,espelhoCor:"#bcd4e2"}
      :{topo:"#34377a",meio:"#c4668a",horizonte:"#ffb06a",solRaio:2,brilho:1.1,chao:"#c98a6a",espelho:true,espelhoCor:"#d9b6c0"},
 nevoa:d?{cor:"#ecdcc2",dens:.00023}:{cor:"#e6a279",dens:.0003},
 sombra:{centro:[0,0,-16],raio:46}}}
var P={
 dia:{capim:["#9cbc6c","#8db061","#acc77a","#80a45e"],seco:"#c9b87a",terra:"#b99c76",pedra:["#b9ae9f","#a39687","#c9bdab","#8f867b"],pedraM:["#9a9187","#7d756e","#aaa196"],
  flor:["#ffd44a","#fff4e0","#ff8fa3","#b79cff","#ffb35a"],pinho:["#3f6b4a","#4f7d52","#2f5a45","#5a8a55"],outono:["#e9903a","#f2b347","#d6602f","#f0c05a"],tronco:"#6b4a33",
  baixo:"#6c8a6e",medio:"#62788f",alto:"#8c93ad",neve:"#f4f0f4",rocha:"#8089a6",nuvem:"#fff8ee",parede:"#e0bd92",teto:"#b24d3c",madeira:"#8a6040"},
 pordosol:{capim:["#9aa55a","#86964f","#aeb363","#74883f"],seco:"#c19a62",terra:"#a88466",pedra:["#b39c92","#9a8579","#c4ab9c","#85766f"],pedraM:["#8d7a77","#6f6264","#9d8b86"],
  flor:["#ffb23c","#ffe2b0","#ff7f8f","#c590d8","#ff9a4a"],pinho:["#34574a","#3f6850","#284a42","#4a7452"],outono:["#e87f36","#f0a23f","#cc5030","#eeb050"],tronco:"#5e4033",
  baixo:"#5d7358",medio:"#58607a",alto:"#8a7a92",neve:"#f7c9bf",rocha:"#7d6f86",nuvem:"#ffd9c0",parede:"#e6b88a",teto:"#a8402f",madeira:"#7e5538"}};
function zs(U,x){return -10.5-2.6*U.fbm(x*.045+3,5.5,3,3)}
function hPerto(U,x,z){var d=z-zs(U,x);return -.66+.66*U.suave(-.4,3.2,d)+(U.fbm(x*.09,z*.09,4,3)-.5)*.5*U.suave(2,9,d)+Math.min(.5,Math.max(0,(d-12)*.04))}
function zs2(U,x){return -430+.00004*x*x+70*(U.fbm(x*.0021,2.2,6,3)-.5)}
function hFundo(U,x,z){var d=zs2(U,x)-z;if(d<0)return -.9+d*.003;
 var a=10*U.suave(0,260,d)+110*Math.pow(U.suave(120,1100,d),1.5)*(.45+U.fbm(x*.0016,z*.0016,8,3)*1.1);
 return YW+a+(U.fbm(x*.012,z*.012,9,3)-.5)*26*U.suave(40,500,d)}
function ilha(x,z,cx,cz,R,A){var r=Math.hypot(x-cx,(z-cz)*1.3)/R;return r>=1?-9:YW-.12+A*Math.pow(1-r*r,1.25)}
function hIlhas(U,x,z){return Math.max(ilha(x,z,-34,-112,40,5.2),ilha(x,z,42,-98,26,3.6),ilha(x,z,6,-215,38,4.4))}
function crista(U,x,z,L,zc,amp){var f=U.fbm(x*.00095+L*7.3,z*.001,20+L,4),r=Math.pow(1-Math.abs(2*f-1),1.1),big=.5+1*U.fbm(x*.00032+L,L*3.1,30+L,3),vx=(x/Math.abs(z)+.384)/.1;big*=1-.8*Math.exp(-vx*vx);
 var env=1-Math.pow(Math.min(1,Math.abs(z-zc)/560),2);return Math.max(YW-.2,amp*r*big*env-6)}

function gable(T){if(gable.g)return gable.g;var g=new T.BufferGeometry(),A=[-.5,0,.5,.5,0,.5,.5,1,0,-.5,0,.5,.5,1,0,-.5,1,0,.5,0,-.5,-.5,0,-.5,-.5,1,0,.5,0,-.5,-.5,1,0,.5,1,0,.5,0,.5,.5,0,-.5,.5,1,0,-.5,0,-.5,-.5,0,.5,-.5,1,0];
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(A),3));return gable.g=g}
function construir(ctx){
 var T=ctx.T,U=ctx.util,v=ctx.variante==="pordosol"?"pordosol":"dia",Q=P[v],r=ctx.rng(4242),pick=function(a){return a[(r()*a.length)|0]},sc=ctx.cena;
 var capimA=Q.capim;
 /* --- terreno do primeiro plano (sombras) --- */
 var cor=function(x,y,z,ny){var d=z-zs(U,x);if(d<1.6)return Q.terra;if(d<3&&ny>.6)return Q.seco;var t=U.fbm(x*.15,z*.15,11,2);
  if(ny<.78)return Q.terra;return capimA[Math.min(3,(t*4.4)|0)]};
 var perto=ctx.lote(11);
 perto.grade(-36,6,36,-18,72,24,function(x,z){return hPerto(U,x,z)},cor,{jit:.55,oco:function(x,y){return y<YW-.02}});
 sc.add(perto.malha());
 var lados=ctx.lote(12);
 [[-420,-36],[36,420]].forEach(function(b){lados.grade(b[0],8,b[1],-30,Math.round((b[1]-b[0])/6),9,function(x,z){return hPerto(U,x,z)},cor,{jit:.4,oco:function(x,y){return y<YW-.02}})});
 sc.add(lados.malha({sombra:false}));
 /* --- pedras, cairn (alvo), flores e capim --- */
 var ped=ctx.lote(13),ge=ctx.prim("dodeca"),gi=ctx.prim("ico",0);
 var cx=.35,cz=-3,tp=hPerto(U,cx,cz),pedras=[[.52,.15,.5],[.42,.17,.4],[.32,.15,.3],[.23,.14,.22],[.15,.12,.14]],y=tp-.02;
 pedras.forEach(function(pe,i){var rot=r()*6,sx=pe[0]*.5,sy=pe[1]*.5;ped.add(ge,{p:[cx+(r()-.5)*.03*i,y+sy*.9,cz+(r()-.5)*.03*i],r:[(r()-.5)*.25,rot,(r()-.5)*.25],s:[sx*1.15,sy,sx]},Q.pedra[i%4],{jit:.07,face:.045});y+=sy*1.75});
 [[-1.7,-2.4,.55],[-2.6,-3.8,.8],[1.9,-2.1,.38],[2.8,-4.6,.62],[-.9,-5.2,.5],[4.6,-3.2,.9],[-5,-5.8,1.1],[1.2,-7.8,.7]].forEach(function(b,i){var h=hPerto(U,b[0],b[1]);
  ped.add(ge,{p:[b[0],h+b[2]*.28,b[1]],r:[r()*.4,r()*6,r()*.4],s:[b[2],b[2]*.62,b[2]*.85]},Q.pedraM[i%3],{jit:.12,face:.05,ao:.3})});
 /* rochas no lago */
 [[-4,-15,1.1],[7,-24,.9],[-12,-34,1.6],[18,-52,2.2],[2,-70,1.4]].forEach(function(b,i){ped.add(ge,{p:[b[0],YW+b[2]*.1,b[1]],r:[r(),r()*6,r()],s:[b[2],b[2]*.7,b[2]*.9]},Q.pedraM[i%3],{jit:.1,face:.05})});
 sc.add(ped.malha());
 var fl=ctx.lote(14),cs=ctx.prim("cone",3),cil=ctx.prim("cil",3),oc=ctx.prim("octa");
 for(var i=0;i<700;i++){var x=(r()-.5)*15+(r()<.35?(r()<.5?-8:8)*r():0),z=-.9-Math.pow(r(),1.25)*8.5,h=hPerto(U,x,z);if(Math.hypot(x-cx,z-cz)<.6||z<zs(U,x)+1.5)continue;
  var nb=2+((r()*3)|0),cg=pick(capimA);for(var q=0;q<nb;q++)fl.add(cs,{p:[x+(r()-.5)*.1,h-.01,z+(r()-.5)*.1],r:[(r()-.5)*.35,r()*6,(r()-.5)*.35],s:[.03,.07+r()*.2,.03]},cg,{vari:.05,face:.05});
  if(r()<.2+.15*(z<-2.5?1:0)){var fh=.1+r()*.16,col=pick(Q.flor);fl.add(cil,{p:[x,h,z],r:[0,0,0],s:[.006,fh,.006]},"#6d9a48",{vari:0,face:0});
   fl.add(oc,{p:[x,h+fh,z],r:[r()*.5,r()*6,0],s:[.03+r()*.015,.016,.03+r()*.015]},col,{vari:.03,face:.03})}}
 sc.add(fl.malha({sombra:false}));
 /* juncos na margem direita */
 var ju=ctx.lote(15);for(i=0;i<110;i++){var jx=3.5+r()*7.5,jz=zs(U,jx)-.3-r()*2.2;ju.add(cs,{p:[jx,YW-.1,jz],r:[(r()-.5)*.3,r()*6,(r()-.5)*.3],s:[.035,.9+r()*1.2,.035]},r()<.5?"#8a9a4a":"#a3ae5a",{vari:.04,face:.03})}
 sc.add(ju.malha({sombra:false}));
 /* --- ilhas: chalé, árvore de outono, pinheiros --- */
 var il=ctx.lote(21);
 il.grade(-120,-60,120,-260,80,66,function(x,z){return hIlhas(U,x,z)},function(x,y,z,ny){return y<YW+.5?Q.terra:(ny<.7?Q.terra:capimA[Math.min(3,(U.fbm(x*.2,z*.2,3,2)*4.4)|0)])},{jit:.4,oco:function(x,y){return y<YW-.03}});
 sc.add(il.malha());var tr=ctx.lote(22),ge2=ctx.prim("tronco",5,.55),co=ctx.prim("cone",6),cu=ctx.prim("cubo"),pr=ctx.prim("cil",3);
 function pinho(L,x,z,h,y0,far){var yb=y0==null?hIlhas(U,x,z):y0,cp=pick(Q.pinho);
  if(!far)L.add(ge2,{p:[x,yb-.1,z],s:[h*.035,h*.2,h*.035]},Q.tronco,{vari:.02,face:.03});
  for(var k=0;k<(far?2:3);k++){var w=h*(far?.32-k*.1:.3-k*.07);L.add(co,{p:[x,yb+h*((far?.1:.15)+k*(far?.3:.22)),z],r:[0,r()*6,0],s:[w,h*(far?.5:.42),w]},cp,{vari:.04,face:.05,ao:.38})}}
 function ilhaPinhos(cxx,czz,rad,n,hmin,hmax,evita){for(var k=0;k<n;k++){var a=r()*6.283,rr=Math.sqrt(r())*rad,x=cxx+Math.cos(a)*rr,z=czz+Math.sin(a)*rr*.75,h=hIlhas(U,x,z);if(h<YW+.6)continue;if(evita&&Math.hypot(x-evita[0],z-evita[1])<evita[2])continue;pinho(tr,x,z,hmin+r()*(hmax-hmin))}}
 ilhaPinhos(-34,-112,36,30,7,13,[-30,-96,13]);ilhaPinhos(42,-98,22,9,6,10,[42,-98,10]);ilhaPinhos(6,-215,34,26,9,17);
 /* árvore de destaque (outono) */
 var ax=42,az=-98,ay=hIlhas(U,ax,az);tr.add(ge2,{p:[ax,ay-.2,az],s:[.65,7,.65]},Q.tronco,{vari:0,ao:.3});
 [[0,9,0,5.2],[-3.3,7.2,.8,3.6],[3.1,7.6,-.9,3.8],[.4,11.2,.6,3.3],[-1.4,8.4,-2.6,3]].forEach(function(b,k){tr.add(ctx.prim("ico",1),{p:[ax+b[0],ay+b[1],az+b[2]],r:[r(),r()*6,0],s:[b[3],b[3]*.82,b[3]]},Q.outono[k%4],{jit:.35,face:.05,ao:.28})});
 /* chalé (telhado de duas águas feito à mão) */
 var hx=-30,hz=-96,hy=hIlhas(U,hx,hz)-.15,ya=.35,cy=Math.cos(ya),sy=Math.sin(ya);
 function loc(dx,dy,dz){return[hx+dx*cy+dz*sy,hy+dy,hz-dx*sy+dz*cy]}
 tr.add(cu,{p:[hx,hy,hz],r:[0,ya,0],s:[9,4.2,6.6]},Q.parede,{vari:0,face:.015,ao:.12});
 tr.add(gable(T),{p:loc(0,4.1,0),r:[0,ya,0],s:[10.6,3,8]},Q.teto,{vari:0,face:.02});
 tr.add(cu,{p:loc(2.4,4.8,-1),r:[0,ya,0],s:[1,2.6,1]},"#7a5a4a",{vari:0});
 tr.add(cu,{p:loc(-2,.05,3.3),r:[0,ya,0],s:[1.3,2.4,.2]},"#5a3b2a",{vari:0,face:0});
 [1.4,3.3].forEach(function(o){tr.add(cu,{p:loc(o,1.3,3.3),r:[0,ya,0],s:[1,1.2,.2]},"#fff0b8",{vari:0,face:0})});
 /* cais */
 tr.add(cu,{p:[hx+1.5,YW+.45,hz+14],r:[0,.12,0],s:[2.2,.22,16]},Q.madeira,{vari:.02,face:.03});
 for(i=0;i<5;i++)tr.add(ctx.prim("cil",4),{p:[hx+.6+(i%2)*1.8+.16*i,YW-.6,hz+8+i*3.2],s:[.18,1.1,.18]},Q.tronco,{vari:0});
 sc.add(tr.malha());
 var ilhasMesh=il.malha({sombra:false});
 /* --- floresta e colinas do fundo --- */
 var fd=ctx.lote(31),fcor=function(x,y,z,ny){var f=U.fbm(x*.01,z*.01,5,2);if(y>60)return f>.5?Q.alto:Q.medio;return f>.55?Q.baixo:Q.medio};
 fd.grade(-7000,-150,7000,-1790,175,30,function(x,z){return hFundo(U,x,z)},function(x,y,z,ny){if(y>90)return Q.alto;return fcor(x,y,z,ny)},{jit:.5,face:.035,oco:function(x,y){return y<YW-.05}});
 var fdM=fd.malha({sombra:false,recebe:false});sc.add(fdM);
 var fl2=ctx.lote(32);var nf=0;for(i=0;i<5200&&nf<720;i++){var tx=(r()-.5)*2600*(r()<.7?1:3),tz=-(450+Math.pow(r(),1.2)*650);if(Math.abs(tx)>5600)continue;var th=hFundo(U,tx,tz);if(th<YW+2||th>110)continue;if(U.fbm(tx*.01,tz*.01,5,2)<.4&&r()<.7)continue;nf++;
  pinho(fl2,tx,tz,16+r()*18,th-.5,true)}
 var arvM=fl2.malha({sombra:false,recebe:false});sc.add(arvM);
 /* --- montanhas em camadas --- */
 var mont=[];
 [[-2350,560,1],[-3350,820,2],[-4400,1080,3]].forEach(function(L,k){[[-16000,-6500],[6500,16000]].forEach(function(b){var mg=ctx.lote(60+k);mg.grade(b[0],L[0]+570,b[1],L[0]-570,24,6,function(x,z){return crista(U,x,z,L[2],L[0],L[1])},function(x,y,z,ny){var t=y/L[1];if(t>.5)return Q.neve;return t>.3?Q.alto:Q.rocha},{jit:.5,face:.06});var mm=mg.malha({sombra:false,recebe:false});mont.push(mm);sc.add(mm)})});
 [[-2350,560,1],[-3350,820,2],[-4400,1080,3]].forEach(function(L,k){var mg=ctx.lote(40+k);
  mg.grade(-6500,L[0]+570,6500,L[0]-570,200,10,function(x,z){return crista(U,x,z,L[2],L[0],L[1])},function(x,y,z,ny){var t=y/L[1];if(y<60)return Q.baixo;if(t>.5+.12*U.ruido(x*.004,z*.004,7))return Q.neve;if(t>.3)return ny>.62?Q.rocha:Q.alto;return ny>.7?Q.medio:Q.rocha},{jit:.5,face:.075});
  var mm=mg.malha({sombra:false,recebe:false});mont.push(mm);sc.add(mm)});
 /* --- nuvens --- */
 var nu=ctx.lote(50),nb=ctx.prim("ico",1);
 for(i=0;i<9;i++){var nx=(r()-.5)*7000,nz=-(2600+r()*2000),ny=520+r()*620,ns=180+r()*180;for(var k=0;k<5;k++)nu.add(nb,{p:[nx+(k-2)*ns*.75,ny+(k%2)*ns*.12,nz+(r()-.5)*ns],r:[0,r()*6,0],s:[ns*(.7+r()*.5),ns*.3,ns*.55]},Q.nuvem,{vari:0,face:.03,ao:.5})}
 var nuM=nu.malha({sombra:false,recebe:false});sc.add(nuM);
 /* --- lago: reflexos espelhados + água --- */
 [ilhasMesh,fdM,arvM].concat(mont).forEach(function(m){sc.add(ctx.espelhar(m,YW,.92))});
 sc.add(ilhasMesh);
 sc.add(ctx.agua({x0:-20000,x1:20000,z0:-6000,z1:-8,y:YW,cor:v==="dia"?"#3d7c9d":"#59477a",alpha:v==="dia"?.34:.4}));
 return{}}

E.registrar3d("paisagem",{
 variantes:[{id:"dia",nome:"Dia",ev:15},{id:"pordosol",nome:"Pôr do sol",ev:11}],
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 /* marco de pedras: 3 m à frente, base no chão (câmera a 0,7 m) */
 alvoPos:function(t,v){return{x:.35,y:hPerto(E.util,.35,-3)+.4-CAM[1],z:3}}
});
})();
