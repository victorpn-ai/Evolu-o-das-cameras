;(function(){
"use strict";
/* ===== Cena: noturna (cidade à noite: neon, luzes, carros com rastros, céu estrelado) ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,rng=U.rng;
var CAM=1.6,DUR=6,VEL=12,X0=-40;
function ceu(){return{id:"ceu",z:1e5,desenhar:function(g,v){var gr=g.createLinearGradient(0,0,0,v.z*.7);gr.addColorStop(0,"#3a2a4a");gr.addColorStop(.25,"#1a1a3a");gr.addColorStop(1,"#05070f");g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);
 var r=rng(99);for(var i=0;i<(v.vis?120:260);i++)v.luz((r()*2-1)*v.z*1.5,v.z*(.05+r()*.8),v.z*.00035,r()<.3?"#ffd9b0":"#cfe0ff",6+r()*40);
 var mx=v.z*.35,my=v.z*.28;g.fillStyle="#f4efe0";g.beginPath();g.arc(mx,my,v.z*.012,0,6.3);g.fill();g.fillStyle="#05070f";g.beginPath();g.arc(mx+v.z*.006,my+v.z*.003,v.z*.0105,0,6.3);g.fill()}}}
function skyline(){return{id:"skyline",z:250,desenhar:function(g,v){for(var x=Math.floor(v.x0/20)*20;x<v.x1;x+=20){var r=rng((x/20+800)|0),h=25+r()*70,w=16+r()*8;g.fillStyle=mix("#0c0f1c","#1a1f33",r());g.fillRect(x,-CAM,w,h+CAM);
  var rr=rng((x/20+900)|0);g.fillStyle="#ffd98a";for(var yy=1;yy<h;yy+=3.2)for(var xx=1.5;xx<w-2;xx+=3)if(rr()<.38){g.globalAlpha=.55+rr()*.45;g.fillRect(x+xx,yy-CAM,1.5,1.9)}g.globalAlpha=1;
  if(r()<.4)v.luz(x+w/2,h-CAM+1,.5,"#ff3322",60)}}}}
function predios(){return{id:"predios",z:40,desenhar:function(g,v){var yb=-CAM;[[-22,-1],[10,1]].forEach(function(p,k){var x0=p[0]-(k?0:18),w=18,h=[26,34][k],r=rng(70+k);g.fillStyle=k?"#141826":"#10131f";g.fillRect(x0,yb,w,h+1.6);
  for(var yy=3;yy<h;yy+=3)for(var xx=1;xx<w-1.5;xx+=2.4){var on=r()<.5;g.fillStyle=on?mix("#ffcf7a","#ffe9b0",r()):"#1d2536";g.fillRect(x0+xx,yb+yy,1.5,1.9);if(on)v.luz(x0+xx+.75,yb+yy+.95,.5,"#ffd070",1.5)}})}}}
function neon(){return{id:"neon",z:24,desenhar:function(g,v){var cx=3,cy=2.2;g.fillStyle="#1a1020";g.fillRect(cx-2.2,cy-.9,4.4,1.8);g.strokeStyle="#3a2a44";g.lineWidth=.05;g.strokeRect(cx-2.2,cy-.9,4.4,1.8);
 var lw=Math.max(v.mpx,.02);function txt(t,x,y,tam,cor,glow){g.save();g.translate(x,y);g.scale(1,-1);g.font="bold "+tam+"px sans-serif";g.textAlign="center";g.textBaseline="middle";g.lineJoin="round";
  g.strokeStyle=glow;g.lineWidth=tam*.2;g.globalAlpha=.35;g.strokeText(t,0,0);g.globalAlpha=1;g.fillStyle=cor;g.fillText(t,0,0);g.restore()}
 txt("BAR",cx-.7,cy+.1,1.1,"#ffd0e8","#ff2d95");txt("24H",cx+1.35,cy+.15,.6,"#d0fff0","#00e0a0");
 g.strokeStyle="#4dd2ff";g.lineWidth=.06;g.beginPath();g.moveTo(cx-2,cy-.65);g.lineTo(cx+2,cy-.65);g.stroke();
 v.luz(cx-.7,cy+.1,.35,"#ff4fa5",25);v.luz(cx+1.35,cy+.15,.2,"#30ffc0",25);v.luz(cx,cy-.65,.12,"#4dd2ff",30);
 g.fillStyle="#262230";g.fillRect(cx-2.6,-CAM,5.2,cy-.9+CAM);g.fillStyle="#ffcf7a";g.fillRect(cx-1.4,-CAM+.2,1.6,1.9);g.fillStyle="#d8c8a0";g.fillRect(cx-1.5,-CAM+2.1,1.8,.15)}}}
function chao(){return{id:"chao",z:30,desenhar:function(g,v){var yb=-CAM;var gr=g.createLinearGradient(0,yb,0,yb-3);gr.addColorStop(0,"#1b1c26");gr.addColorStop(1,"#0a0a10");g.fillStyle=gr;g.fillRect(v.x0,yb-60,v.x1-v.x0,60);
 var r=rng(31);[["#ff2d95",3],["#4dd2ff",3],["#ffcf7a",-6]].forEach(function(c){for(var i=0;i<8;i++){g.fillStyle=c[0];g.globalAlpha=.12+r()*.1;g.fillRect(c[1]+(r()-.5)*2,yb-2.6*r(),.1+r()*.3,.6+r()*.9)}});g.globalAlpha=1;
 g.fillStyle="rgba(255,255,255,.18)";for(var x=Math.floor(v.x0/6)*6;x<v.x1;x+=6)g.fillRect(x,yb-1.8,2.5,.12)}}}
function poste(Z,X){return{id:"poste"+Z,z:Z,desenhar:function(g,v){var lw=Math.max(.1,v.mpx);g.fillStyle="#0b0b10";g.fillRect(X-lw/2,-CAM,lw,CAM+6.5);g.beginPath();g.moveTo(X,5);g.quadraticCurveTo(X+.6,6.6,X+1.6,6.4);g.lineWidth=lw*.7;g.strokeStyle="#0b0b10";g.stroke();
 var gr=g.createRadialGradient(X+1.6,6.3,0,X+1.6,6.3,5);gr.addColorStop(0,"rgba(255,200,110,.35)");gr.addColorStop(1,"rgba(255,200,110,0)");g.fillStyle=gr;g.fillRect(X-4,1,11,6);v.luz(X+1.6,6.3,.18,"#ffc870",120)}}}
function carros(){return{id:"carros",z:30,desenhar:function(g,v){var T=v.dt||0,pos=function(s,ph,dir){var u=(((s+ph)%DUR)+DUR)%DUR;return dir>0?X0+VEL*u:-X0-VEL*u},cars=[[0,1,0],[2.1,1,0],[4.3,1,0],[1,-1,.9],[3.6,-1,.9]];
 cars.forEach(function(c,i){var dir=c[1],yy=-CAM+.72+c[2]*0;var s0=v.tempo-T/2,s1=v.tempo+T/2,n=Math.max(1,Math.min(60,Math.ceil(T*VEL/.8))),
  ok=T*VEL>1.2;function seg(col,off,w,inten){var pts=[];for(var k=0;k<=n;k++){var s=s0+(s1-s0)*k/n;pts.push(pos(s,c[0],dir)+off)}
   for(k=1;k<=n;k++){var a=pts[k-1],b=pts[k];if(Math.abs(b-a)>VEL*(s1-s0)/n*3)continue;g.strokeStyle=col;g.lineWidth=w;g.globalAlpha=.95;g.lineCap="round";g.beginPath();g.moveTo(a,yy);g.lineTo(b,yy);g.stroke()}
   v.luz(pos(v.tempo,c[0],dir)+off,yy,w*.5,col,inten)}
  if(!ok){var cx=pos(v.tempo,c[0],dir);g.fillStyle="#0d0d12";g.beginPath();g.moveTo(cx-2.2,-CAM+.3);g.lineTo(cx-2.2,-CAM+.85);g.lineTo(cx-1,-CAM+1.05);g.lineTo(cx-.6,-CAM+1.45);g.lineTo(cx+.8,-CAM+1.45);g.lineTo(cx+1.4,-CAM+1.05);g.lineTo(cx+2.2,-CAM+.9);g.lineTo(cx+2.2,-CAM+.3);g.closePath();g.fill();g.fillStyle="#000";g.beginPath();g.arc(cx-1.3,-CAM+.3,.34,0,6.3);g.arc(cx+1.4,-CAM+.3,.34,0,6.3);g.fill()}
  seg("#fff2d0",dir*2.1,.26,90);seg("#ff2a1a",-dir*2.1,.2,70)})}}}
function ponto(){return{id:"ponto",z:4,desenhar:function(g,v){var yb=-CAM;g.fillStyle="#0a0b10";g.fillRect(-2.6,yb,.1,2.6);g.fillRect(1.8,yb,.1,2.6);g.fillRect(-2.7,yb+2.5,4.7,.12);
 g.fillStyle="#e8f0ff";g.fillRect(-2.3,yb+.5,1.9,1.6);g.fillStyle="#d8452a";g.fillRect(-2.3,yb+1.7,1.9,.4);v.texto("VIAJE",-1.35,yb+1.35,.38,"#2a3a6a","bold sans-serif");v.texto("LINHA 24",-1.35,yb+.8,.2,"#223","sans-serif");
 g.strokeStyle="#0a0b10";g.lineWidth=.05;g.beginPath();g.moveTo(-2.7,yb+.9);g.lineTo(2,yb+.9);g.stroke()}}}
C.registrar({id:"noturna",nome:"Noturna",desc:"Cidade à noite: neon, janelas acesas, carros com rastros de luz e céu estrelado.",dica:"Tripé + tempo longo (2 a 8 s) desenha rastros de luz; ISO alto com tempo curto traz ruído.",
 ev:4,duracao:DUR,alvo:{nome:"Letreiro de neon",dist:24,altura:1.8,largura:4.4},fundo:{dist:250},velocidadeAlvo:0,alvoPos:function(){return{x:3,y:2.2,z:24}},
 camadas:[ceu(),skyline(),predios(),neon(),chao(),poste(18,-7),poste(36,9),carros(),ponto()]});
})();
