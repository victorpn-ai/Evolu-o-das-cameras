;(function(){
"use strict";
/* ===== Cena: urbana (rua com fachadas em perspectiva, letreiros, postes, pedestres e carro) ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,rng=U.rng,fbm=U.fbm;
var CAM=1.6,TONS=["#c9a27a","#b5655a","#d8c9a8","#7f9aa8","#c98f4a","#a9b58a","#9a8aa8","#d9b8a0"];
function P(z,X,Y,Z){return[z*X/Z,z*(Y-CAM)/Z]}
function quad(g,z,a,b,c,d){var p=[P(z,a[0],a[1],a[2]),P(z,b[0],b[1],b[2]),P(z,c[0],c[1],c[2]),P(z,d[0],d[1],d[2])];g.beginPath();g.moveTo(p[0][0],p[0][1]);for(var i=1;i<4;i++)g.lineTo(p[i][0],p[i][1]);g.closePath()}
function facade(side,Z0,Z1,idx){var zl=Math.sqrt(Z0*Z1),X=side*8.2,r=rng(idx*131+(side>0?7:3)),H=9+r()*10,cor=TONS[(r()*TONS.length)|0],nf=Math.floor(H/3);
 var sg=["PADARIA","LIVROS","CAFÉ","FLORES","HOTEL","BAR","DISCOS","RELÓGIOS"],nome=sg[(idx*3+(side>0?1:0))%sg.length],aw=["#b3322a","#2c6a8f","#d09a2a","#3a7a4a"][(r()*4)|0];
 return{id:"fac"+side+"_"+idx,z:zl,desenhar:function(g,v){
  quad(g,zl,[X,0,Z0],[X,H,Z0],[X,H,Z1],[X,0,Z1]);var gr=g.createLinearGradient(0,P(zl,X,H,Z0)[1],0,P(zl,X,0,Z0)[1]);gr.addColorStop(0,mix(cor,"#ffffff",.15));gr.addColorStop(1,mix(cor,"#3a2a20",.25));g.fillStyle=gr;g.fill();
  g.strokeStyle="rgba(40,25,15,.45)";g.lineWidth=Math.max(v.mpx,.01);g.stroke();
  // reboco: manchas e linhas de tijolo/junta
  for(var i=0;i<nf*2;i++){var Y=2.7+i*1.5;quad(g,zl,[X,Y,Z0],[X,Y+.04,Z0],[X,Y+.04,Z1],[X,Y,Z1]);g.fillStyle="rgba(0,0,0,.10)";g.fill()}
  for(var f=1;f<nf;f++)for(var Z=Z0+1.1;Z<Z1-1.4;Z+=2.8){var Y0=f*3+.5;
   quad(g,zl,[X,Y0,Z],[X,Y0+1.7,Z],[X,Y0+1.7,Z+1.3],[X,Y0,Z+1.3]);var wg=g.createLinearGradient(0,P(zl,X,Y0+1.7,Z)[1],0,P(zl,X,Y0,Z)[1]);wg.addColorStop(0,"#bcd8e8");wg.addColorStop(.5,"#6d8fa6");wg.addColorStop(1,r()<.3?"#f0cf8a":"#2f4658");g.fillStyle=wg;g.fill();g.strokeStyle="#f2ead8";g.lineWidth=Math.max(v.mpx*1.5,.014);g.stroke();
   quad(g,zl,[X,Y0,Z+.65],[X,Y0+1.7,Z+.65],[X,Y0+1.7,Z+.68],[X,Y0,Z+.68]);g.fillStyle="#f2ead8";g.fill();
   quad(g,zl,[X,Y0-.08,Z-.1],[X,Y0,Z-.1],[X,Y0,Z+1.4],[X,Y0-.08,Z+1.4]);g.fillStyle="#9a8a78";g.fill()}
  // loja do térreo
  quad(g,zl,[X,.2,Z0+.8],[X,2.6,Z0+.8],[X,2.6,Z1-.8],[X,.2,Z1-.8]);g.fillStyle="#26323a";g.fill();
  quad(g,zl,[X,.3,Z0+1],[X,2.2,Z0+1],[X,2.2,Z0+(Z1-Z0)*.55],[X,.3,Z0+(Z1-Z0)*.55]);g.fillStyle="rgba(255,214,140,.55)";g.fill();
  for(var s=0;s<8;s++){var za=Z0+.8+(Z1-Z0-1.6)*s/8,zb=Z0+.8+(Z1-Z0-1.6)*(s+1)/8;quad(g,zl,[X-side*.5,2.6,za],[X-side*.9,2.2,za],[X-side*.9,2.2,zb],[X-side*.5,2.6,zb]);g.fillStyle=s%2?"#f4efe4":aw;g.fill()}
  // letreiro horizontal sobre o toldo (afinado em perspectiva)
  var pa=P(zl,X,3.6,Z0+1),pb=P(zl,X,2.7,Z1-1);g.fillStyle="#1b1b1b";g.fillRect(Math.min(pa[0],pb[0]),pb[1],Math.abs(pb[0]-pa[0]),pa[1]-pb[1]);
  g.save();g.translate((pa[0]+pb[0])/2,(pa[1]+pb[1])/2);g.scale(Math.abs(pb[0]-pa[0])/(.62*nome.length*.9),1);g.scale(1,-1);g.font="bold "+(Math.abs(pa[1]-pb[1])*.62)+"px sans-serif";g.fillStyle="#f6d778";g.textAlign="center";g.textBaseline="middle";g.fillText(nome,0,0);g.restore()}}}
function chao(Z0,Z1){var zl=Math.sqrt(Z0*Z1);return{id:"chao"+Z0,z:zl,desenhar:function(g,v){
 quad(g,zl,[-30,0,Z0],[30,0,Z0],[30,0,Z1],[-30,0,Z1]);g.fillStyle="#b8ad9b";g.fill();
 quad(g,zl,[-6,0,Z0],[6,0,Z0],[6,0,Z1],[-6,0,Z1]);var gr=g.createLinearGradient(0,P(zl,0,0,Z0)[1],0,P(zl,0,0,Z1)[1]);gr.addColorStop(0,"#4a4a50");gr.addColorStop(1,"#6a6a70");g.fillStyle=gr;g.fill();
 var r=rng(Z0|0);for(var i=0;i<(v.vis?60:160);i++){var X=(r()*2-1)*6,Z=Z0+r()*(Z1-Z0),a=P(zl,X,0,Z),b=P(zl,X+.15,0,Z+.1);g.fillStyle=r()<.5?"rgba(255,255,255,.07)":"rgba(0,0,0,.12)";g.fillRect(a[0],a[1],Math.max(b[0]-a[0],v.mpx),Math.max(a[1]-b[1],v.mpx))}
 for(var Zd=Math.ceil(Z0/6)*6;Zd<Z1;Zd+=6){quad(g,zl,[-.08,0,Zd],[.08,0,Zd],[.08,0,Zd+3],[-.08,0,Zd+3]);g.fillStyle="#e8d27a";g.fill()}
 if(Z0<=10&&Z1>=10)for(var k=-5;k<=5;k++){quad(g,zl,[k*1.1-.4,0,10],[k*1.1+.4,0,10],[k*1.1+.4,0,12.5],[k*1.1-.4,0,12.5]);g.fillStyle="#f2f0e8";g.fill()}
 [-6,6].forEach(function(X){quad(g,zl,[X,0,Z0],[X+Math.sign(X)*.2,0,Z0],[X+Math.sign(X)*.2,0,Z1],[X,0,Z1]);g.fillStyle="#d8d0c0";g.fill();for(var Z=Math.ceil(Z0/2)*2;Z<Z1;Z+=2){quad(g,zl,[X+Math.sign(X)*.2,0,Z],[X+Math.sign(X)*2,0,Z],[X+Math.sign(X)*2,0,Z+.03],[X+Math.sign(X)*.2,0,Z+.03]);g.fillStyle="rgba(60,50,40,.35)";g.fill()}})}}}
function poste(Z,side){return{id:"poste"+Z+side,z:Z,desenhar:function(g,v){var x=side*6.4,lw=Math.max(.12,v.mpx);g.fillStyle="#2f3a40";g.fillRect(x-lw/2,-CAM,lw,CAM+6);g.fillRect(x-lw*.7,-CAM,lw*1.4,.5);g.beginPath();g.moveTo(x,4.6);g.quadraticCurveTo(x-side*.9,5.9,x-side*1.4,5.9);g.lineWidth=lw*.7;g.strokeStyle="#2f3a40";g.stroke();g.fillStyle="#fff6d0";g.beginPath();g.ellipse(x-side*1.5,5.85,.35,.12,0,0,6.3);g.fill()}}}
function pessoa(id,Z,X,cor,calca,pele,alvo){return{id:id,z:Z,desenhar:function(g,v){var u=1,lw=Math.max(v.mpx,.008);
 g.fillStyle=calca;g.fillRect(X-.17,-CAM,.14,.9);g.fillRect(X+.03,-CAM,.14,.9);g.fillStyle="#222";g.fillRect(X-.19,-CAM,.17,.07);g.fillRect(X+.03,-CAM,.17,.07);
 var gr=g.createLinearGradient(X-.25,0,X+.25,0);gr.addColorStop(0,mix(cor,"#000",.3));gr.addColorStop(.4,cor);gr.addColorStop(1,mix(cor,"#000",.25));g.fillStyle=gr;g.beginPath();g.moveTo(X-.25,-CAM+.85);g.lineTo(X+.25,-CAM+.85);g.lineTo(X+.22,-CAM+1.45);g.quadraticCurveTo(X,-CAM+1.58,X-.22,-CAM+1.45);g.closePath();g.fill();
 g.strokeStyle="rgba(0,0,0,.25)";g.lineWidth=lw;for(var i=0;i<6;i++){g.beginPath();g.moveTo(X-.2+i*.08,-CAM+.9);g.lineTo(X-.2+i*.08,-CAM+1.4);g.stroke()}
 g.fillStyle=pele;g.beginPath();g.arc(X,-CAM+1.65,.11,0,6.3);g.fill();g.fillStyle="#3a2418";g.beginPath();g.arc(X,-CAM+1.69,.115,3.3,6.1);g.fill();
 g.fillStyle=cor;g.fillRect(X-.33,-CAM+.9,.09,.55);g.fillRect(X+.24,-CAM+.9,.09,.55)}}}
function carro(Z){return{id:"carro",z:Z,desenhar:function(g,v){var X=-2.3,y0=-CAM,lw=Math.max(v.mpx,.008);
 g.fillStyle="#1e1e22";g.fillRect(X-.9,y0,.25,.35);g.fillRect(X+.65,y0,.25,.35);
 var gr=g.createLinearGradient(0,y0,0,y0+1.4);gr.addColorStop(0,"#9c1f24");gr.addColorStop(1,"#c63a32");g.fillStyle=gr;g.beginPath();g.moveTo(X-.95,y0+.3);g.lineTo(X-.95,y0+.85);g.lineTo(X-.7,y0+1.0);g.lineTo(X-.6,y0+1.4);g.lineTo(X+.6,y0+1.4);g.lineTo(X+.7,y0+1.0);g.lineTo(X+.95,y0+.85);g.lineTo(X+.95,y0+.3);g.closePath();g.fill();
 g.fillStyle="#1d2a34";g.beginPath();g.moveTo(X-.52,y0+1.0);g.lineTo(X-.46,y0+1.33);g.lineTo(X+.46,y0+1.33);g.lineTo(X+.52,y0+1.0);g.closePath();g.fill();
 g.fillStyle="#ff3b2a";g.fillRect(X-.9,y0+.7,.3,.12);g.fillRect(X+.6,y0+.7,.3,.12);g.fillStyle="#eee";g.fillRect(X-.25,y0+.42,.5,.17);v.texto("RUA 1D23",X,y0+.505,.1,"#111","monospace");
 g.strokeStyle="rgba(0,0,0,.4)";g.lineWidth=lw;for(var i=0;i<8;i++){g.beginPath();g.moveTo(X-.9,y0+.32+i*.015);g.lineTo(X+.9,y0+.32+i*.015);g.stroke()}}}}
function placaBandeira(Z,side,txt,cor){return{id:"band"+txt,z:Z,desenhar:function(g,v){var x=side*6.2;g.fillStyle="#2a2a2a";g.fillRect(x-.04,2.6-CAM,.08,.5);g.fillStyle=cor;g.fillRect(x-1.0*side-(side>0?1.0:0)+(side>0?0:-1.0),3.0-CAM,2,.7);
 g.strokeStyle="#f3ead0";g.lineWidth=.04;g.strokeRect(x-1.0*side-(side>0?1.0:0)+(side>0?0:-1.0),3.0-CAM,2,.7);v.texto(txt,x-side*1.0,3.35-CAM,.4,"#f8f0d8","bold sans-serif")}}}
var cam=[];
[[8,14],[14,22],[22,34],[34,52],[52,80],[80,130]].forEach(function(z,i){cam.push(facade(-1,z[0],z[1],i),facade(1,z[0],z[1],i+10))});
[[3,7],[7,12],[12,20],[20,35],[35,70],[70,160]].forEach(function(z){cam.push(chao(z[0],z[1]))});
cam.push({id:"ceu",z:1e5,desenhar:function(g,v){var gr=g.createLinearGradient(0,0,0,v.z*.6);gr.addColorStop(0,"#e8e2d4");gr.addColorStop(1,"#6fa2cf");g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);var r=rng(4);for(var i=0;i<16;i++){g.fillStyle="rgba(255,255,255,.55)";g.beginPath();g.ellipse((r()*2-1)*v.z*.7,v.z*(.15+r()*.4),v.z*(.05+r()*.06),v.z*.012,0,0,6.3);g.fill()}}});
cam.push({id:"skyline",z:300,desenhar:function(g,v){var r=rng(9);for(var x=Math.floor(v.x0/22)*22;x<v.x1;x+=22){var rr=rng((x/22+500)|0),h=20+rr()*60,w=18+rr()*10;g.fillStyle=mix("#9fb0bc","#d8dcdc",rr()*.5);g.fillRect(x,-CAM*0+(-CAM),w,h+CAM);g.fillStyle="rgba(255,255,255,.35)";for(var yy=2;yy<h;yy+=4)for(var xx=2;xx<w-2;xx+=4)if(rr()<.5)g.fillRect(x+xx,yy,1.6,2.2)}}});
cam.push(poste(15,-1),poste(15,1),poste(32,-1),poste(32,1),poste(60,-1),poste(60,1));
cam.push(placaBandeira(18,1,"HOTEL","#7a2230"),placaBandeira(26,-1,"CAFÉ","#2f5a42"),placaBandeira(40,1,"DISCOS","#2d3f7a"));
cam.push(carro(17),pessoa("p1",12,-1.4,"#3b6aa0","#2a2a33","#d9a07a"),pessoa("p2",13,-1.9,"#c96a2a","#4a3a2a","#8a5a3a"),pessoa("p3",9.5,1.1,"#c8312a","#2b2b30","#e0b48c"),pessoa("p4",21,1.8,"#6a8a4a","#333","#c88a60"));
C.registrar({id:"urbana",nome:"Urbana",desc:"Rua com fachadas, letreiros, postes, pedestres e um carro.",dica:"Grande-angular mostra as linhas convergindo; foque no pedestre e abra o diafragma para separar do fundo.",
 ev:13,duracao:8,alvo:{nome:"Pedestre de casaco vermelho",dist:9.5,altura:1.75,largura:.6},fundo:{dist:60},velocidadeAlvo:0,
 alvoPos:function(){return{x:1.1,y:-CAM+.9,z:9.5}},camadas:cam});
})();
