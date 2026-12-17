;(function(){
"use strict";
/* ===== Cena: movimento (ciclista cruzando o quadro a 8 m, 8 m/s; tempo cíclico de 3 s) ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,rng=U.rng;
var CAM=1.4,ZA=8,VEL=8,DUR=3,CIC=0.34;
function xAt(t){var u=((t%DUR)+DUR)%DUR;return -12+VEL*u}
function ceu(){return{id:"ceu",z:1e5,desenhar:function(g,v){var gr=g.createLinearGradient(0,0,0,v.z*.5);gr.addColorStop(0,"#d9ecf6");gr.addColorStop(1,"#4a8fd0");g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);var r=rng(2);for(var i=0;i<14;i++){g.fillStyle="rgba(255,255,255,.7)";g.beginPath();g.ellipse((r()*2-1)*v.z*.8,v.z*(.08+r()*.35),v.z*(.05+r()*.05),v.z*.012,0,0,6.3);g.fill()}}}}
function arvores(){return{id:"arvores",z:60,desenhar:function(g,v){var r=rng(6);g.fillStyle="#9fbf9a";g.fillRect(v.x0,-CAM*60/60-0.2,v.x1-v.x0,12);
 for(var x=Math.floor(v.x0/6)*6;x<v.x1;x+=6){var rr=rng((x/6+300)|0),h=8+rr()*9;g.fillStyle="#5a4630";g.fillRect(x+2.6,-CAM,.6,h*.5);
  for(var k=0;k<5;k++){g.fillStyle=mix("#2f6a2c","#8fc050",rr());g.beginPath();g.ellipse(x+3+(rr()-.5)*3,-CAM+h*.5+rr()*h*.5,2.2+rr()*1.5,1.8+rr()*1.4,0,0,6.3);g.fill()}}}}}
function cerca(){return{id:"cerca",z:14,desenhar:function(g,v){var yb=-CAM,h=1.5,r=rng(14);g.fillStyle="#3f7a2e";g.fillRect(v.x0,yb-8,v.x1-v.x0,8.4);
 var st=Math.max(.12,v.mpx*2);g.fillStyle="#8a6a44";for(var x=Math.floor(v.x0/.28)*.28;x<v.x1;x+=.28){g.fillStyle=((x/.28)|0)%2?"#8a6a44":"#7a5a38";g.fillRect(x,yb,.2,h)}
 g.fillStyle="#5a4028";g.fillRect(v.x0,yb+.35,v.x1-v.x0,.08);g.fillRect(v.x0,yb+1.1,v.x1-v.x0,.08);
 g.fillStyle="#4a3420";for(x=Math.floor(v.x0/4)*4;x<v.x1;x+=4)g.fillRect(x,yb-.05,.16,h+.15);
 g.strokeStyle="rgba(0,0,0,.25)";g.lineWidth=Math.max(v.mpx,.006);g.beginPath();for(x=Math.floor(v.x0/.28)*.28;x<v.x1;x+=.28){g.moveTo(x+.1,yb);g.lineTo(x+.1+(r()-.5)*.02,yb+h)}g.stroke()}}}
function pista(){return{id:"pista",z:ZA,desenhar:function(g,v){var yb=-CAM;g.fillStyle="#6f6a62";g.fillRect(v.x0,yb-3,v.x1-v.x0,3.2);g.fillStyle="#8a8478";g.fillRect(v.x0,yb-.05,v.x1-v.x0,.2);
 g.fillStyle="#f0efe6";for(var x=Math.floor(v.x0/2)*2;x<v.x1;x+=2)g.fillRect(x,yb-1.2,1,.1);var r=rng(5);g.fillStyle="rgba(0,0,0,.18)";for(var i=0;i<(v.vis?200:600);i++)g.fillRect(v.x0+r()*(v.x1-v.x0),yb-3+r()*3,.04,.02)}}}
function ciclista(){return{id:"ciclista",z:ZA,movel:true,anim:true,desenhar:function(g,v){var x=xAt(v.tempo),y0=-CAM+CIC,lw=Math.max(v.mpx,.004),ang=-x/CIC,pa=ang*1.0;
 function roda(cx){g.strokeStyle="#16161a";g.lineWidth=.045;g.beginPath();g.arc(cx,y0,CIC,0,6.3);g.stroke();g.strokeStyle="#c9c9d0";g.lineWidth=.012;g.beginPath();g.arc(cx,y0,CIC-.035,0,6.3);g.stroke();
  g.strokeStyle="rgba(210,210,220,.9)";g.lineWidth=Math.max(lw*.8,.004);g.beginPath();for(var i=0;i<24;i++){var a=ang+i*.2618;g.moveTo(cx,y0);g.lineTo(cx+Math.cos(a)*(CIC-.04),y0+Math.sin(a)*(CIC-.04))}g.stroke();g.fillStyle="#999";g.beginPath();g.arc(cx,y0,.02,0,6.3);g.fill()}
 roda(x-.55);roda(x+.55);
 g.strokeStyle="#c8222a";g.lineWidth=.035;g.lineCap="round";g.beginPath();g.moveTo(x-.55,y0);g.lineTo(x-.12,y0+.02);g.lineTo(x+.08,y0+.58);g.lineTo(x-.3,y0+.55);g.lineTo(x-.55,y0);g.moveTo(x+.08,y0+.58);g.lineTo(x+.5,y0+.62);g.lineTo(x+.55,y0);g.moveTo(x-.12,y0+.02);g.lineTo(x-.15,y0+.62);g.stroke();
 g.strokeStyle="#111";g.lineWidth=.03;g.beginPath();g.moveTo(x+.42,y0+.7);g.lineTo(x+.58,y0+.68);g.moveTo(x-.2,y0+.66);g.lineTo(x-.08,y0+.66);g.stroke();
 var px=Math.cos(pa)*.17,py=Math.sin(pa)*.17;g.strokeStyle="#222";g.lineWidth=.03;g.beginPath();g.moveTo(x-px,y0+.02-py);g.lineTo(x+px,y0+.02+py);g.stroke();
 // pernas
 g.strokeStyle="#1d2a44";g.lineWidth=.1;g.beginPath();g.moveTo(x-.14,y0+.68);g.lineTo(x+.1+px,y0+.35+py);g.lineTo(x+px,y0+.02+py);g.moveTo(x-.14,y0+.68);g.lineTo(x+.1-px,y0+.35-py);g.lineTo(x-px,y0+.02-py);g.stroke();
 // tronco com listras
 g.fillStyle="#f2c230";g.beginPath();g.moveTo(x-.3,y0+.78);g.lineTo(x-.12,y0+.68);g.lineTo(x+.38,y0+1.02);g.lineTo(x+.34,y0+1.2);g.lineTo(x-.12,y0+1.0);g.closePath();g.fill();
 g.save();g.clip();g.strokeStyle="#1d4f9a";g.lineWidth=.045;for(var i=0;i<8;i++){g.beginPath();g.moveTo(x-.3+i*.1,y0+.6);g.lineTo(x-.1+i*.1,y0+1.3);g.stroke()}g.restore();
 g.strokeStyle="#e0a583";g.lineWidth=.06;g.beginPath();g.moveTo(x+.3,y0+1.1);g.lineTo(x+.45,y0+.88);g.lineTo(x+.5,y0+.7);g.stroke();
 g.fillStyle="#e0a583";g.beginPath();g.arc(x+.46,y0+1.22,.09,0,6.3);g.fill();g.fillStyle="#c8222a";g.beginPath();g.ellipse(x+.45,y0+1.28,.13,.08,.15,0,Math.PI);g.fill();g.beginPath();g.ellipse(x+.44,y0+1.29,.14,.07,.1,0,6.3);g.fill();
 g.strokeStyle="#fff";g.lineWidth=.012;g.beginPath();g.moveTo(x+.34,y0+1.3);g.lineTo(x+.54,y0+1.26);g.stroke()}}}
function moita(){return{id:"moita",z:4,desenhar:function(g,v){var r=rng(41);[[-1,-.2],[1,.1]].forEach(function(p){var bx=p[0]*(v.x1-v.x0)*.46+(v.x0+v.x1)/2;for(var i=0;i<(v.vis?60:140);i++){g.fillStyle=mix("#1f4a22","#6aa040",r());g.beginPath();g.ellipse(bx+(r()-.5)*1.8,-CAM+r()*.9,.14+r()*.14,.07+r()*.08,r()*3,0,6.3);g.fill()}})}}}
C.registrar({id:"movimento",nome:"Movimento",desc:"Um ciclista cruza o quadro a 8 m, a 8 m/s. O tempo é cíclico (3 s).",dica:"1/1000 s congela; 1/60 s com panorâmica (pan) deixa o ciclista nítido e o fundo riscado.",
 ev:14,duracao:DUR,alvo:{nome:"Ciclista",dist:ZA,altura:1.7,largura:1.8},fundo:{dist:60},velocidadeAlvo:VEL,
 alvoPos:function(t){return{x:xAt(t),y:-CAM+.85,z:ZA}},camadas:[ceu(),arvores(),cerca(),pista(),ciclista(),moita()]});
})();
