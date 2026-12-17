;(function(){
"use strict";
/* ===== Cena: retrato (pessoa a 2,5 m, folhagem a 12 m e luzes ao fundo a 22 m) ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,rng=U.rng;
var ZP=2.5;
function fundo(){return{id:"fundo",z:22,desenhar:function(g,v){var gr=g.createLinearGradient(0,v.y0,0,v.y1);gr.addColorStop(0,"#3d5a2a");gr.addColorStop(.5,"#7a9a48");gr.addColorStop(1,"#cfe0a0");g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);
 var r=rng(21);for(var i=0;i<60;i++){g.fillStyle=mix("#2f4a22","#a8c060",r());g.globalAlpha=.55;g.beginPath();g.ellipse(v.x0+r()*(v.x1-v.x0),v.y0+r()*(v.y1-v.y0),1+r()*3,.7+r()*2,r()*3,0,6.3);g.fill()}g.globalAlpha=1;
 g.fillStyle="#e8d4b0";g.fillRect(-9,-3,7,6);g.fillStyle="#8a4a2a";g.fillRect(-9.3,3,7.6,.5);
 for(i=0;i<70;i++)v.luz(v.x0+r()*(v.x1-v.x0),v.y0+r()*(v.y1-v.y0),.05+r()*.07,r()<.7?"#ffe9a8":"#fff6d8",18+r()*30)}}}
function folhagem(){return{id:"folhagem",z:12,desenhar:function(g,v){var r=rng(12),cols=["#2c5a24","#3f7a2e","#5c9a3a","#86b84a","#1f4220"],n=v.vis?380:700;
 var gr=g.createLinearGradient(0,v.y0,0,v.y1);gr.addColorStop(0,"#2a4a20");gr.addColorStop(1,"#4f7a30");g.fillStyle=gr;g.globalAlpha=.55;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);g.globalAlpha=1;
 for(var c=0;c<cols.length;c++){g.fillStyle=cols[c];g.beginPath();for(var i=0;i<n/cols.length;i++){var x=v.x0+r()*(v.x1-v.x0),y=v.y0+r()*(v.y1-v.y0),l=.25+r()*.45,a=r()*6.28,w=l*.4;
  if(Math.abs(x)<.0&&false)continue;g.moveTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.quadraticCurveTo(x-Math.sin(a)*w,y+Math.cos(a)*w,x-Math.cos(a)*l,y-Math.sin(a)*l);g.quadraticCurveTo(x+Math.sin(a)*w,y-Math.cos(a)*w,x+Math.cos(a)*l,y+Math.sin(a)*l)}g.fill()}
 g.strokeStyle="rgba(20,40,15,.35)";g.lineWidth=Math.max(v.mpx,.01);g.beginPath();for(i=0;i<120;i++){x=v.x0+r()*(v.x1-v.x0);y=v.y0+r()*(v.y1-v.y0);g.moveTo(x,y);g.lineTo(x+(r()-.5)*.4,y+(r()-.5)*.4)}g.stroke();
 for(i=0;i<(v.vis?25:50);i++)v.luz(v.x0+r()*(v.x1-v.x0),v.y0+r()*(v.y1-v.y0)*.9,.03+r()*.04,"#fff2c0",14)}}}
function pessoa(){return{id:"pessoa",z:ZP,desenhar:function(g,v){var r=rng(5),lw=Math.max(v.mpx,.0015),pele="#e2a888",peleS="#c98a6a",cab=["#4a2412","#6a3a1c","#8a5228","#2c140a"];
 // ombros e suéter de tricô
 var sw=g.createLinearGradient(-.25,0,.25,0);sw.addColorStop(0,"#9a3b2a");sw.addColorStop(.5,"#c4523a");sw.addColorStop(1,"#8a3224");g.fillStyle=sw;g.beginPath();g.moveTo(-.34,-.5);g.quadraticCurveTo(-.34,-.2,-.17,-.16);g.lineTo(.17,-.16);g.quadraticCurveTo(.34,-.2,.34,-.5);g.closePath();g.fill();
 g.save();g.clip();g.strokeStyle="rgba(60,10,5,.28)";g.lineWidth=lw*1.2;for(var i=-12;i<=12;i++){g.beginPath();g.moveTo(i*.03,-.5);for(var y=-.5;y<-.15;y+=.02)g.lineTo(i*.03+Math.sin(y*90+i)*.006,y);g.stroke()}
 g.strokeStyle="rgba(255,200,170,.18)";for(i=0;i<22;i++){g.beginPath();g.moveTo(-.34,-.5+i*.016);g.lineTo(.34,-.5+i*.016);g.stroke()}g.restore();
 g.fillStyle="#e8d8b8";g.beginPath();g.ellipse(0,-.165,.1,.034,0,0,6.3);g.fill();g.strokeStyle="rgba(100,70,40,.4)";g.lineWidth=lw;for(i=0;i<9;i++){g.beginPath();g.arc(-.09+i*.022,-.165,.012,0,3.14);g.stroke()}
 // cabelo ao fundo
 g.fillStyle=cab[0];g.beginPath();g.moveTo(-.115,.02);g.quadraticCurveTo(-.15,.17,0,.16);g.quadraticCurveTo(.15,.17,.115,.02);g.quadraticCurveTo(.15,-.12,.11,-.19);g.lineTo(-.11,-.19);g.quadraticCurveTo(-.15,-.12,-.115,.02);g.fill();
 // pescoço e cabeça
 g.fillStyle=peleS;g.fillRect(-.036,-.17,.072,.085);g.fillStyle=pele;g.beginPath();g.ellipse(0,-.005,.074,.097,0,0,6.3);g.fill();
 g.beginPath();g.ellipse(-.076,-.005,.011,.022,0,0,6.3);g.ellipse(.076,-.005,.011,.022,0,0,6.3);g.fill();
 var fg=g.createRadialGradient(-.02,.03,.01,0,0,.11);fg.addColorStop(0,"rgba(255,230,200,.35)");fg.addColorStop(1,"rgba(150,80,50,.25)");g.fillStyle=fg;g.beginPath();g.ellipse(0,-.005,.074,.097,0,0,6.3);g.fill();
 g.fillStyle="rgba(220,110,100,.28)";g.beginPath();g.ellipse(-.045,-.03,.02,.012,0,0,6.3);g.ellipse(.045,-.03,.02,.012,0,0,6.3);g.fill();
 // olhos
 [-1,1].forEach(function(s){var ex=s*.033,ey=.012;g.fillStyle="#f6f0e8";g.beginPath();g.moveTo(ex-.0145,ey);g.quadraticCurveTo(ex,ey+.0125,ex+.0145,ey);g.quadraticCurveTo(ex,ey-.009,ex-.0145,ey);g.fill();
  g.save();g.beginPath();g.moveTo(ex-.0145,ey);g.quadraticCurveTo(ex,ey+.0125,ex+.0145,ey);g.quadraticCurveTo(ex,ey-.009,ex-.0145,ey);g.clip();
  var ig=g.createRadialGradient(ex,ey,.001,ex,ey,.0062);ig.addColorStop(0,"#3a2a14");ig.addColorStop(.5,"#6a8a4a");ig.addColorStop(.9,"#2e4a2a");ig.addColorStop(1,"#14200f");g.fillStyle=ig;g.beginPath();g.arc(ex,ey,.0062,0,6.3);g.fill();
  g.strokeStyle="rgba(230,220,150,.5)";g.lineWidth=lw*.7;for(var k=0;k<14;k++){g.beginPath();g.moveTo(ex+Math.cos(k*.45)*.0025,ey+Math.sin(k*.45)*.0025);g.lineTo(ex+Math.cos(k*.45)*.0058,ey+Math.sin(k*.45)*.0058);g.stroke()}
  g.fillStyle="#0a0a0a";g.beginPath();g.arc(ex,ey,.0027,0,6.3);g.fill();g.fillStyle="rgba(255,255,255,.95)";g.beginPath();g.arc(ex-.0022,ey+.0025,.0014,0,6.3);g.fill();g.restore();
  g.strokeStyle="#2a1208";g.lineWidth=lw*2;g.beginPath();g.moveTo(ex-.0155,ey);g.quadraticCurveTo(ex,ey+.014,ex+.0155,ey);g.stroke();
  g.lineWidth=lw*.9;for(k=0;k<9;k++){var t=k/8,lx=ex-.0145+t*.029,ly=ey+.0125*4*t*(1-t)*.98;g.beginPath();g.moveTo(lx,ly);g.lineTo(lx+s*.002*(t-.5)*4,ly+.0055);g.stroke()}
  g.strokeStyle="#3a1c0c";g.lineWidth=lw*.8;for(k=0;k<26;k++){g.beginPath();var bx=ex-.02+k*.0016;g.moveTo(bx,ey+.027+Math.sin(k*.12)*.003);g.lineTo(bx+.004*s,ey+.024+Math.sin(k*.12)*.003+.001);g.stroke()}
  g.strokeStyle="rgba(150,90,70,.4)";g.lineWidth=lw;g.beginPath();g.moveTo(ex-.015,ey+.012);g.quadraticCurveTo(ex,ey+.022,ex+.015,ey+.012);g.stroke()});
 // nariz e boca
 g.strokeStyle="rgba(150,80,60,.55)";g.lineWidth=lw*1.5;g.beginPath();g.moveTo(0,.004);g.quadraticCurveTo(-.006,-.025,-.012,-.034);g.quadraticCurveTo(0,-.04,.012,-.034);g.stroke();
 g.fillStyle="#b04a44";g.beginPath();g.moveTo(-.022,-.06);g.quadraticCurveTo(-.01,-.052,0,-.055);g.quadraticCurveTo(.01,-.052,.022,-.06);g.quadraticCurveTo(0,-.075,-.022,-.06);g.fill();g.strokeStyle="#7a2a2a";g.lineWidth=lw*1.2;g.beginPath();g.moveTo(-.022,-.06);g.quadraticCurveTo(0,-.062,.022,-.06);g.stroke();
 // franja e fios
 for(var c=0;c<cab.length;c++){g.strokeStyle=cab[c];g.lineWidth=Math.max(lw*(1.4-c*.2),.0007);g.beginPath();for(i=0;i<(v.vis?150:340);i++){var a=Math.PI*(.05+r()*.9),rad=.085+r()*.03,sx=Math.cos(a)*rad*.9,sy=Math.sin(a)*rad*1.1+.01;
  var dir=sx<0?-1:1,ex2,ey2;if(Math.abs(sx)<.05){dir=r()<.5?-1:1;ex2=sx+dir*(.03+r()*.07);ey2=Math.max(sy-.02-r()*.03,.075+r()*.02)}else{ex2=sx+dir*(r()*.04);ey2=sy-.1-r()*.2}g.moveTo(sx+(r()-.5)*.01,sy);g.bezierCurveTo(sx+dir*.02,sy+.01,ex2,ey2+.05,ex2,ey2)}g.stroke()}
 g.strokeStyle="#3a1c0c";g.lineWidth=lw*1.1;for(i=0;i<40;i++){var bx2=-.052+i*.0013,by=.04+Math.sin(i*.08)*.005;g.beginPath();g.moveTo(bx2-.03,by);g.lineTo(bx2-.027,by+.004);g.stroke();g.beginPath();g.moveTo(bx2+.06,by+.002);g.lineTo(bx2+.063,by+.006);g.stroke()}}}}
function primeiro(){return{id:"primeiro",z:1.0,desenhar:function(g,v){var r=rng(3);[[-.75,-.35],[.75,.42]].forEach(function(p,k){g.fillStyle=k?"#2f6a2a":"#3a7a30";for(var i=0;i<6;i++){g.beginPath();g.ellipse(p[0]+(r()-.5)*.25,p[1]+(r()-.5)*.25,.28,.09,r()*3,0,6.3);g.fill()}})}}}
C.registrar({id:"retrato",nome:"Retrato",desc:"Uma pessoa a 2,5 m, com folhagem e luzes desfocadas ao fundo.",dica:"Abertura grande e 85 mm separam a pessoa do fundo; foque no olho.",
 ev:12,duracao:8,alvo:{nome:"Olho",dist:ZP,altura:.16,largura:.2},fundo:{dist:22},velocidadeAlvo:0,alvoPos:function(){return{x:.033,y:.012,z:ZP}},
 camadas:[fundo(),folhagem(),pessoa(),primeiro()]});
})();
