;(function(){
"use strict";
/* ===== Cena 3D: movimento (ciclista low-poly cruzando a ciclovia de um parque ao entardecer) =====
   Mundo: câmera fixa em (0, 1,4, 0) olhando para -Z. A ciclovia corre ao longo de x em z = -8; o ciclista (olhando para +x)
   passa a 8 m, a 8 m/s, em laço de 3 s (x: -12 -> +12, igual à cena 2D). Atrás: cerca de ripas (riscos no pan), sebe, árvores, colinas e montanhas na névoa. */
var E=window.CENAS3D;if(!E)return;
var CAM=[0,1.4,0],ZA=8,VEL=8,DUR=3,RR=.34,PI=Math.PI,ZW=-ZA;
function xAt(t){var u=((t%DUR)+DUR)%DUR;return -12+VEL*u}
function ambiente(){return{
 sol:{dir:[-.5,.27,.62],cor:"#ffb878",inten:1.45},
 fill:{dir:[.6,.3,.5],cor:"#cdd6f2",inten:.12},
 hemi:{ceu:"#a9b9e4",chao:"#8c7e66",inten:.74},
 ceu:{topo:"#4f78bd",meio:"#cfb4bd",horizonte:"#ffcfa0",solRaio:2,brilho:1,chao:"#c8a57e"},
 nevoa:{cor:"#f0cfae",dens:.0021},
 sombra:{centro:[0,0,-9],raio:20,normalBias:.03,bias:-.0004}}}
var VERDES=["#8aab55","#79a04e","#9bb863","#6f9650","#a7bd69"],FOLHAS=["#5f8f48","#74a04e","#4f7d46","#8db35a","#6b9a4a","#a3b95a"],PINHOS=["#35634a","#42704f","#2f5844","#4a7a52"];
function construir(ctx){
 var T=ctx.T,U=ctx.util,r=ctx.rng(4242),sc=ctx.cena,pick=function(a){return a[(r()*a.length)|0]};
 var cubo=ctx.prim("cubo"),cil=ctx.prim("cil",8),cil4=ctx.prim("cil",4),cil6=ctx.prim("cil",6),ico0=ctx.prim("ico",0),ico1=ctx.prim("ico",1),cone6=ctx.prim("cone",6),cone4=ctx.prim("cone",4),cone7=ctx.prim("cone",7),tro=ctx.prim("tronco",7,.55);
 var C1=new T.Color(),C2=new T.Color();
 function mixc(a,b,t){C1.set(a);C2.set(b);return C1.lerp(C2,Math.max(0,Math.min(1,t))).getStyle()}
 /* ---- terreno ---- */
 function H(x,z){if(z>-14)return 0;var d=-z-14,s=U.suave(0,70,d),b=U.suave(150,520,d);
  return s*3.2*(U.fbm(x*.03,z*.03,7,3)-.4)+U.suave(30,320,d)*34*(U.fbm(x*.0048,z*.0048,3,3)-.35)+b*150*Math.pow(1-Math.abs(2*U.fbm(x*.0016+9,z*.0016,21,4)-1),1.15)*(.35+U.fbm(x*.0009,z*.0009,5,2)) }
 function corTer(x,y,z,ny){var d=-z-14,n=U.ruido(x*.07,z*.07,3);if(d<0)return pick(VERDES);
  var c=pick(VERDES);if(y>45)return mixc(mixc("#6d84a0","#8e93b8",U.suave(45,230,y)),"#d9c2c0",U.suave(180,320,y)*.6);if(y>10)return mixc(c,"#6f8aa0",U.suave(10,45,y)*.7);
  if(n>.62)return mixc(c,"#c3b36a",.5);return c}
 var ter=ctx.lote(1);
 /* frente da ciclovia: gramado + calçada de grama (y=0) */
 ter.grade(-60,6,60,-6.45,40,12,function(x,z){return .14*(U.fbm(x*.35,z*.35,1,2)-.5)*U.suave(-6.3,-3,z)},function(x,y,z,ny){return mixc("#86a851","#a4bb66",U.ruido(x*.18,z*.18,2))},{face:.025});
 /* atrás da ciclovia */
 ter.grade(-140,-9.7,140,-70,70,26,H,corTer,{face:.04});
 sc.add(ter.malha({sombra:false}));
 var terL=ctx.lote(10);
 terL.grade(-420,-70,420,-220,60,16,H,corTer,{face:.045});
 terL.grade(-1100,-220,1100,-560,54,16,H,corTer,{face:.05});
 terL.grade(-1900,-560,1900,-1000,44,10,H,corTer,{face:.05});
 sc.add(terL.malha({sombra:false,recebe:false}));
 /* ---- ciclovia (asfalto), faixas e meio-fio ---- */
 var via=ctx.lote(2);
 via.grade(-160,-6.45,160,-9.7,120,3,function(){return 0},function(x,y,z){return U.ruido(x*.8,z*3,6)>.55?"#6c666c":(U.ruido(x*.35,z*.6,7)>.5?"#777077":"#7e777c")},{face:.025});
 for(var i=-50;i<50;i++){via.add(cubo,{p:[i*3+1,0,-6.78],s:[2.6,.012,.09]},"#efe9dc",{vari:.01,face:.01});via.add(cubo,{p:[i*3+1,0,-9.38],s:[2.6,.012,.09]},"#efe9dc",{vari:.01,face:.01})}
 for(i=-46;i<46;i++){var cc=pick(["#bdb29c","#b3a892","#c4baa5"]);via.add(cubo,{p:[i*3.5,0,-6.55],s:[3.46,.13,.26]},cc,{vari:.02,face:.02});via.add(cubo,{p:[i*3.5,0,-9.9],s:[3.46,.13,.26]},cc,{vari:.02,face:.02})}
 sc.add(via.malha({sombra:false}));
 /* ---- cerca de ripas (riscos verticais) ---- */
 var ce=ctx.lote(3),ZF=-11.8;
 for(i=-44;i<=44;i+=2.4){ce.add(cubo,{p:[i,0,ZF-.03],s:[.1,1.5,.1]},"#8b6a48",{vari:.02,face:.02})}
 ce.add(cubo,{p:[0,.28,ZF-.01],s:[130,.07,.035]},"#a47d58",{vari:0,face:0});ce.add(cubo,{p:[0,.9,ZF-.01],s:[130,.07,.035]},"#a47d58",{vari:0,face:0});
 for(i=-325;i<325;i++){var px=i*.2,hh=1.2+(r()-.5)*.06;var pc=pick(["#f1e8d4","#e9dfc8","#f6eedc","#e4d8bd"]);
  ce.add(cubo,{p:[px,0,ZF],s:[.125,hh,.024]},pc,{vari:.015,face:.02});ce.add(cone4,{p:[px,hh,ZF],r:[0,PI/4,0],s:[.088,.1,.088*.024/.125*1.1]},pc,{vari:.015,face:.02})}
 sc.add(ce.malha({sombra:true}));
 /* ---- vegetação: sebe atrás da cerca, árvores, pinheiros ---- */
 var arv=ctx.lote(4),sebe=ctx.lote(5),far=ctx.lote(6);
 for(i=0;i<110;i++){var hx=-48+96*(i+r()*.8)/110,hz=ZF-1.3-r()*1.6,hs=1+r()*.8;sebe.add(ico0,{p:[hx,hs*.55,hz],r:[r(),r()*6,0],s:[hs*1.3,hs*.85,hs]},pick(FOLHAS),{jit:.14,face:.06,ao:.35})}
 for(i=0;i<40;i++){hx=-50+100*(i+r())/40;hz=ZF-2.6-r()*3;hs=.8+r()*.9;sebe.add(ico0,{p:[hx,hs*.7,hz],r:[r(),r()*6,0],s:[hs*1.1,hs*.9,hs]},pick(FOLHAS),{jit:.14,face:.06,ao:.3})}
 function arvore(L,x,z,h,paleta){var y0=H(x,z);L.add(tro,{p:[x,y0,z],s:[h*.03,h*.55,h*.03]},"#6a4b37",{vari:.02,ao:.3});
  for(var k=0;k<5;k++){var a=r()*6.283,rr=h*.1*r(),s=h*(.15+r()*.07);L.add(k<2?ico1:ico0,{p:[x+Math.cos(a)*rr,y0+h*(.58+k*.09+r()*.05),z+Math.sin(a)*rr],r:[r(),r()*6,0],s:[s,s*.85,s]},pick(paleta||FOLHAS),{jit:.2,face:.06,ao:.22})}}
 function pinheiro(L,x,z,h){var y0=H(x,z);L.add(cil6,{p:[x,y0,z],s:[h*.025,h*.2,h*.025]},"#5a4030",{vari:0});
  for(var k=0;k<4;k++){var s=h*(.2-k*.036);L.add(cone7,{p:[x,y0+h*(.14+k*.19),z],r:[0,r()*3,0],s:[s,h*.3,s]},pick(PINHOS),{jit:.06,face:.06,ao:.35})}}
 for(i=0;i<34;i++){hx=-56+112*(i+r()*.8)/34;arvore(arv,hx,-(21+r()*22),6.5+r()*4)}
 for(i=0;i<26;i++){hx=-60+120*(i+r()*.8)/26;pinheiro(arv,hx,-(26+r()*34),8+r()*6)}
 var folhaOut=["#d9a441","#c8803a","#b5ab4a","#8db35a"];for(i=0;i<5;i++)arvore(arv,-30+r()*60,-(18+r()*8),6+r()*2,folhaOut);
 for(i=0;i<220;i++){hz=-(70+r()*330);hx=(r()*2-1)*(Math.abs(hz)*1.1+20);var hh2=H(hx,hz);if(hh2>60)continue;var s2=4+r()*6+Math.abs(hz)*.012;
  if(r()<.55)far.add(cone6,{p:[hx,hh2-.5,hz],s:[s2*.45,s2*1.5,s2*.45]},pick(PINHOS),{jit:.1,face:.05,ao:.3});else far.add(ico0,{p:[hx,hh2+s2*.6,hz],r:[r(),r()*6,0],s:[s2,s2*.8,s2]},pick(FOLHAS),{jit:.2,face:.06,ao:.25})}
 sc.add(arv.malha({sombra:false,recebe:false}));sc.add(sebe.malha({sombra:false,recebe:false}));sc.add(far.malha({sombra:false,recebe:false}));
 /* ---- nuvens ---- */
 var nu=ctx.lote(7);
 for(i=0;i<10;i++){var nx=-420+840*(i+r()*.8)/10,nz=-(380+r()*380),ny=70+r()*110,ns=18+r()*26,n2=3+((r()*2)|0);
  for(var k=0;k<n2;k++)nu.add(ico0,{p:[nx+(k-n2/2)*ns*.9,ny+(r()-.5)*ns*.3,nz],r:[r(),r()*6,0],s:[ns*(.8+r()*.5),ns*.32,ns*.6]},pick(["#ffe8d8","#ffd9c4","#fff1e6","#f6cfd0"]),{vari:.02,face:.03})}
 sc.add(nu.malha({sombra:false,recebe:false}));
 /* ---- primeiro plano: tufos, flores, moitas laterais, mourões ---- */
 var pp=ctx.lote(8);
 for(i=0;i<220;i++){var fx=(r()-.5)*40,fz=3-r()*9.2;if(Math.abs(fx)<1.6&&fz>-2)continue;var t=r();
  if(t<.55)pp.add(ctx.prim("tetra"),{p:[fx,.02,fz],r:[r()*.4,r()*6,r()*.4],s:[.05,.16+r()*.14,.05]},pick(VERDES),{vari:.05,face:.04});
  else pp.add(ctx.prim("octa"),{p:[fx,.12,fz],r:[0,r()*6,0],s:[.045,.03,.045]},pick(["#ffd54a","#fff4e0","#ff9fb2","#c9a8ff"]),{vari:.02})}
 [[-4.2,-3,1.1],[4.6,-3.4,1.2],[-6.8,-5,1.5],[7.4,-4.8,1.3],[-2.8,-5.4,.7],[3.6,-5.5,.8]].forEach(function(b){for(var k=0;k<5;k++){var s=b[2]*(.5+r()*.6);pp.add(ico1,{p:[b[0]+(r()-.5)*b[2],s*.6,b[1]+(r()-.5)*b[2]],r:[r(),r()*6,0],s:[s,s*.75,s]},pick(FOLHAS),{jit:.18,face:.06,ao:.3})}});
 for(i=0;i<8;i++){var bxx=-14+i*4.1;pp.add(cil6,{p:[bxx,0,-6.0],s:[.05,.5,.05]},"#e8e0cf",{vari:.02});pp.add(cil6,{p:[bxx,.5,-6.0],s:[.055,.04,.055]},"#d9672f",{vari:0})}
 sc.add(pp.malha({sombra:false,recebe:false}));
 /* ---- lampadas, banco, lixeira, placas ---- */
 var ob=ctx.lote(9),luz=[];
 function poste(x,z,h){ob.add(cil6,{p:[x,0,z],s:[.07,h,.07]},"#40434d",{vari:0});ob.add(cubo,{p:[x+.35,h-.05,z],s:[.8,.05,.05]},"#40434d",{vari:0});ob.add(cil6,{p:[x+.75,h-.12,z],s:[.14,.1,.14]},"#40434d",{vari:0});luz.push([x+.75,h-.2,z,.12,7])}
 for(i=-4;i<=4;i++)poste(i*12.5-3,-10.9,4.2);
 for(i=-5;i<=5;i++)poste(i*15+2,-27,4.6);
 var bq=[-7.5,-10.7];
 ob.add(cubo,{p:[bq[0],.42,bq[1]],s:[1.6,.06,.45]},"#b7835a",{vari:.02});ob.add(cubo,{p:[bq[0],.72,bq[1]-.24],r:[-.15,0,0],s:[1.6,.4,.05]},"#b7835a",{vari:.02});
 [-.7,.7].forEach(function(o){ob.add(cubo,{p:[bq[0]+o,0,bq[1]],s:[.06,.45,.4]},"#4a4a52",{vari:0})});
 ob.add(cil6,{p:[8.5,0,-10.6],s:[.22,.7,.22]},"#4f6b5a",{vari:.02});ob.add(cil6,{p:[8.5,.7,-10.6],s:[.25,.05,.25]},"#3d5246",{vari:0});
 ob.add(cil6,{p:[17,0,-6.2],s:[.04,1.8,.04]},"#6c6f77",{vari:0});ob.add(cubo,{p:[17,1.5,-6.2],s:[.55,.5,.04]},"#2f7fb5",{vari:.01});ob.add(cubo,{p:[17,1.62,-6.17],s:[.22,.04,.01]},"#fff",{vari:0});
 sc.add(ob.malha({sombra:true}));
 var lg=new T.SphereGeometry(1,6,4);ctx._geos.push(lg);var mats={};
 luz.forEach(function(L,k){var M=mats[L[4]]||(mats[L[4]]=new T.MeshBasicMaterial({color:new T.Color("#ffd9a0").multiplyScalar(L[4]),fog:false}));var m=new T.Mesh(lg,M);m.position.set(L[0],L[1],L[2]);m.scale.setScalar(L[3]);sc.add(m)});
 /* ---- o ciclista ---- */
 var Y=new T.Vector3(0,1,0),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_w=new T.Vector3();
 function tubo(L,a,b,r0,r1,cor,op){_v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);var len=_v.length();_q.setFromUnitVectors(Y,_v.multiplyScalar(1/len));_e.setFromQuaternion(_q,"YXZ");
  L.add(ctx.prim("tronco",6,r1/r0),{p:a,r:[_e.x,_e.y,_e.z],s:[r0,len,r0]},cor,op||{vari:0,face:.012})}
 function ik(H,A,L1,L2,hint){var d=_v.set(A[0]-H[0],A[1]-H[1],A[2]-H[2]),D=d.length(),u=d.clone().multiplyScalar(1/D);
  if(D>L1+L2-.002){D=L1+L2-.002}var a=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-a*a));
  var hv=new T.Vector3(hint[0],hint[1],hint[2]);hv.sub(u.clone().multiplyScalar(hv.dot(u))).normalize();
  return[H[0]+u.x*a+hv.x*h,H[1]+u.y*a+hv.y*h,H[2]+u.z*a+hv.z*h]}
 var G=new T.Group();sc.add(G);
 var AZUL="#2b9a93",PELE="#d99a73",CAMI="#f0a93b",SHORT="#2c3350",CAPA="#e4573d",SAPA="#f4efe6";
 /* rodas (rotacionam em z) */
 function roda(seed){var L=ctx.lote(seed),n=22,seg=2*RR*Math.sin(PI/n)*1.14,k;
  for(k=0;k<n;k++){var a=k/n*PI*2,c=Math.cos(a),s=Math.sin(a);L.add(cubo,{p:[c*(RR-.036),s*(RR-.036),0],r:[0,0,a-PI/2],s:[seg,.036,.05]},"#2a2c33",{vari:0,face:.02});
   L.add(cubo,{p:[c*(RR-.062),s*(RR-.062),0],r:[0,0,a-PI/2],s:[seg*.9,.018,.034]},"#c9ced6",{vari:0,face:.02})}
  for(k=0;k<16;k++){a=k/16*PI*2;L.add(cil4,{p:[0,0,k%2?.014:-.014],r:[0,0,a-PI/2],s:[.0045,RR-.07,.0045]},"#dfe3e8",{vari:0,face:0})}
  L.add(cil,{p:[0,0,-.04],r:[PI/2,0,0],s:[.026,.08,.026]},"#9aa0aa",{vari:0});
  var m=L.malha({sombra:true});return m}
 var rodaT=roda(11),rodaF=roda(12);rodaT.position.set(-.55,RR,0);rodaF.position.set(.55,RR,0);G.add(rodaT);G.add(rodaF);
 /* quadro */
 var Q=ctx.lote(13),BB=[0,.3,0],Tt=[-.13,.9,0],Cb=[-.15,.96,0],Hh=[.44,.9,0],Hb=[.47,.78,0];
 tubo(Q,BB,Tt,.019,.017,AZUL);tubo(Q,Tt,Cb,.012,.012,"#25272d");tubo(Q,[-.12,.86,0],Hh,.017,.017,AZUL);tubo(Q,BB,Hb,.024,.02,AZUL);tubo(Q,Hb,[.455,.92,0],.022,.022,AZUL);
 [-1,1].forEach(function(s){tubo(Q,BB,[-.55,RR,s*.052],.012,.01,AZUL);tubo(Q,[-.13,.86,0],[-.55,RR,s*.052],.011,.009,AZUL);tubo(Q,[.465,.8,0],[.55,RR,s*.056],.014,.011,"#25272d");
  Q.add(cil,{p:[.5,.99,s*.19],r:[0,0,-.3],s:[.011,.1,.011]},"#25272d",{vari:0});Q.add(cil,{p:[.6,.9,s*.2],r:[0,0,-.1],s:[.011,.06,.011]},"#25272d",{vari:0})});
 Q.add(cil,{p:[.5,.995,-.2],r:[PI/2,0,0],s:[.012,.4,.012]},"#25272d",{vari:0});tubo(Q,[.46,.92,0],[.5,1.0,0],.016,.014,"#25272d");
 Q.add(cubo,{p:[-.2,.98,0],r:[0,0,.05],s:[.27,.045,.12]},"#2a2b31",{vari:0,face:.02});Q.add(cil,{p:[-.18,.96,0],s:[.012,.04,.012]},"#25272d",{vari:0});
 tubo(Q,[.05,.4,.0],[.04,.57,.0],.03,.03,"#d6dde6",{vari:0,face:0});   // garrafa
 G.add(Q.malha({sombra:true}));
 /* corpo (parte fixa em relação à bicicleta) */
 var B=ctx.lote(14),HIP=[-.15,.98,0],SH=[.27,1.34,0],NK=[.33,1.4,0],HD=[.4,1.5,0];
 B.add(ctx.prim("tronco",8,1.18),{p:HIP,r:[0,0,-Math.atan2(SH[0]-HIP[0],SH[1]-HIP[1])],s:[.082,Math.hypot(SH[0]-HIP[0],SH[1]-HIP[1]),.145]},function(x,y,z,t){return(t>.4&&t<.52)?"#fff1d6":(t>.62&&t<.7?"#d9702f":CAMI)},{vari:0,face:.015});
 B.add(cil,{p:[HIP[0]-.01,HIP[1]-.06,0],r:[0,0,-.2],s:[.1,.1,.15]},SHORT,{vari:0});
 tubo(B,SH,NK,.05,.045,PELE);
 B.add(ctx.prim("ico",2),{p:HD,r:[0,0,0],s:[.092,.1,.088]},PELE,{vari:0,face:.01});
 B.add(ctx.prim("ico",2),{p:[HD[0]-.012,HD[1]+.035,0],r:[0,0,.12],s:[.135,.095,.118]},CAPA,{vari:0,face:.02});
 B.add(cubo,{p:[HD[0]-.01,HD[1]+.07,0],s:[.1,.03,.2]},"#fff0e0",{vari:0}),B.add(cubo,{p:[HD[0]+.085,HD[1]+.005,0],r:[0,0,.1],s:[.05,.03,.16]},"#1f2229",{vari:0});
 B.add(ico0,{p:[HD[0]+.082,HD[1]-.04,0],s:[.03,.022,.03]},"#c9876a",{vari:0});
 B.add(ico0,{p:[HD[0]-.13,HD[1]+.0,0],s:[.04,.04,.04]},"#7a4a30",{vari:0});
 [-1,1].forEach(function(s){var S=[.27,1.32,s*.18],Hn=[.52,.995,s*.2];var El=ik(S,Hn,.3,.29,[-.25,-.2,s*.9]);
  tubo(B,S,El,.05,.042,CAMI,{vari:0,face:.015});tubo(B,El,Hn,.037,.03,PELE);B.add(ico1,{p:Hn,s:[.045,.04,.045]},"#25272d",{vari:0});B.add(ico1,{p:S,s:[.062,.06,.062]},CAMI,{vari:0})});
 var corpo=B.malha({sombra:true});G.add(corpo);
 /* manivela, pedais, sapatos, pernas */
 var M;
 /* a haste da manivela precisa ficar em z=±.085: refaz com deslocamento (dois braços) */
 M=ctx.lote(15);M.add(cil,{p:[0,0,.075],s:[.016,.17,.016]},"#25272d",{vari:0});M.add(cil,{p:[0,0,-.075],r:[0,0,PI],s:[.016,.17,.016]},"#25272d",{vari:0});
 M.add(cil,{p:[0,0,.058],r:[PI/2,0,0],s:[.1,.012,.1]},"#cfd4db",{vari:0,face:.02});M.add(cil6,{p:[0,0,.058],r:[PI/2,0,0],s:[.05,.016,.05]},"#7a7f88",{vari:0});
 var manivela=M.malha({sombra:true});manivela.position.set(BB[0],BB[1],0);G.add(manivela);
 function sapato(seed){var L=ctx.lote(seed);L.add(cubo,{p:[-.015,-.02,0],s:[.17,.07,.085]},SAPA,{vari:0,face:.015});L.add(ico1,{p:[.085,.015,0],s:[.07,.04,.045]},SAPA,{vari:0,face:.015});L.add(cubo,{p:[-.04,.0,0],s:[.1,.012,.088]},"#25272d",{vari:0});return L.malha({sombra:true})}
 function membro(seed,cor,cor2){var L=ctx.lote(seed);L.add(ctx.prim("tronco",7,.78),{s:[1,1,1]},cor,{vari:0,face:.012});return L.malha({sombra:true})}
 var pernas=[-1,1].map(function(s,i){return{s:s,sapato:sapato(20+i),coxa:membro(22+i,SHORT),canela:membro(24+i,PELE),joelho:null}});
 var coxaGeo=function(seed){var L=ctx.lote(seed);L.add(ctx.prim("tronco",7,.72),{s:[1,1,1]},SHORT,{vari:0,face:.012});return L.malha({sombra:true})};
 pernas.forEach(function(p,i){p.coxa=coxaGeo(30+i);G.add(p.sapato);G.add(p.coxa);G.add(p.canela);
  var L=ctx.lote(40+i);L.add(ico1,{s:[1,1,1]},PELE,{vari:0});p.joelho=L.malha({sombra:false});G.add(p.joelho)});
 var Yv=new T.Vector3(0,1,0);
 function limb(m,a,b,r0){_v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);var len=_v.length();m.position.set(a[0],a[1],a[2]);m.quaternion.setFromUnitVectors(Yv,_v.multiplyScalar(1/len));m.scale.set(r0,len,r0)}
 /* luzes do ciclista (emissivas: viram rastro/bokeh) */
 var Mf=new T.MeshBasicMaterial({color:new T.Color("#fff0c8").multiplyScalar(14),fog:false}),Mt=new T.MeshBasicMaterial({color:new T.Color("#ff2a1a").multiplyScalar(10),fog:false});
 var lf=new T.Mesh(lg,Mf);lf.position.set(.545,.99,0);lf.scale.set(.03,.022,.04);G.add(lf);var lt=new T.Mesh(lg,Mt);lt.position.set(-.215,.89,0);lt.scale.set(.022,.022,.03);G.add(lt);
 G.position.z=ZW;G.userData.movel=true;   // o teste de invariância ignora o que se move com o tempo
 function atualizar(t){
  var x=xAt(t),pa=-x/RR/2.4;G.position.x=x;
  rodaT.rotation.z=-x/RR;rodaF.rotation.z=-x/RR;
  manivela.rotation.z=pa-PI/2;corpo.position.y=.006*Math.sin(2*pa);
  pernas.forEach(function(p,i){var ang=pa+(p.s>0?0:PI),px=BB[0]+Math.cos(ang)*.17,py=BB[1]+Math.sin(ang)*.17,z=p.s*.13;
   p.sapato.position.set(px+.03,py+.04,z);p.sapato.rotation.z=.1+.12*Math.sin(ang);
   var A=[px-.035,py+.085,z],Hp=[HIP[0]-.01,HIP[1]-.03+corpo.position.y,p.s*.085],Kn=ik(Hp,A,.43,.42,[1,.15,p.s*.2]);
   limb(p.coxa,Hp,Kn,.075);limb(p.canela,Kn,A,.05);p.joelho.position.set(Kn[0],Kn[1],Kn[2]);p.joelho.scale.set(.052,.052,.052)})}
 atualizar(0);
 return{atualizar:atualizar,sombraDinamica:true}}

E.registrar3d("movimento",{
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 alvoPos:function(t){return{x:xAt(t),y:-CAM[1]+.85,z:ZA}}
});
})();
