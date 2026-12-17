;(function(){
"use strict";
/* ===== Cena: paisagem (lago, montanhas, rochas e flores em primeiro plano). Desenhada por código. ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,fbm=U.fbm,rng=U.rng;
var HOR=-0.05; // horizonte (tangente)
var PAL={
 dia:{top:"#2f78c2",hor:"#cfe8f4",sol:[0.2,0.3],solc:"#fffbe8",nuv:"#ffffff",nuvS:"#c9dcec",m1:"#a3b8d0",m1s:"#7f97b5",neve:"#f6f9fc",m2:"#6c86a6",m2s:"#4d6685",col:"#2f5d46",col2:"#234a38",
  lago0:"#7db4d4",lago1:"#2b6c8c",junco:"#6f8338",junco2:"#9aab52",pedra:"#7a6e62",pedra2:"#5d5248",pedraL:"#a29484",capim:"#4d7a2b",capim2:"#7aa83c",flor:"#f4c430",flor2:"#ffffff",ceu2:"#fff4d0",neb:"rgba(220,235,245,"},
 pordosol:{top:"#222f6b",hor:"#f7a64c",sol:[0.12,-0.01],solc:"#fff2c0",nuv:"#ff9a6b",nuvS:"#8a4a7a",m1:"#a67a9a",m1s:"#7d5b86",neve:"#f6c3ad",m2:"#5d4a7c",m2s:"#3d3260",col:"#222c4a",col2:"#161d36",
  lago0:"#f2a05e",lago1:"#3a3a78",junco:"#2c3a2a",junco2:"#55603a",pedra:"#4d4040",pedra2:"#352c30",pedraL:"#8a6a5e",capim:"#34411f",capim2:"#6d7a30",flor:"#ffb23c",flor2:"#ffd9a0",ceu2:"#ffd08a",neb:"rgba(255,170,120,"}};
var cache={};
function A(z,t){return z*t}
function ridgeFn(seed,base,amp,freq,pk){return function(xt){var n=fbm(xt*freq,seed,5),r=Math.pow(n,1.6)*amp+base;var p=Math.abs(Math.sin(xt*freq*3.1+seed))*pk;return r+p*n}}
var RF={m1:ridgeFn(11,0.03,0.2,5,0.03),m2:ridgeFn(5,0.012,0.09,9,0.012),col:ridgeFn(3,0.004,0.035,22,0.003)};
function wnd(v,z){return{a:v.x0/z,b:v.x1/z}}
function ridgePath(g,v,z,fn,y0){var st=Math.max(v.mpx*1.5,z*0.0004),xs=Math.floor(v.x0/st)*st;g.beginPath();g.moveTo(xs,y0);
 for(var x=xs;x<=v.x1+st;x+=st)g.lineTo(x,z*(HOR+fn(x/z)));g.lineTo(v.x1+st,y0);g.closePath()}
function layerCeu(P){return{id:"ceu",z:1e5,desenhar:function(g,v){var z=v.z,yh=z*HOR,yt=Math.max(v.y1,yh+z*.9);
 var gr=g.createLinearGradient(0,yh,0,yh+z*0.75);gr.addColorStop(0,P.hor);gr.addColorStop(1,P.top);g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,Math.max(v.y1,yt)-v.y0);
 var sx=z*P.sol[0],sy=z*(HOR+P.sol[1]+(P.sol[1]<0.1?0.08:0)),R=z*0.55;var rg=g.createRadialGradient(sx,sy,0,sx,sy,R);rg.addColorStop(0,P.solc);rg.addColorStop(0.03,P.ceu2);rg.addColorStop(1,"rgba(255,230,180,0)");g.globalAlpha=.8;g.fillStyle=rg;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);g.globalAlpha=1;
 g.fillStyle=P.solc;g.beginPath();g.arc(sx,sy,z*0.012,0,6.3);g.fill();
 var r=rng(77);for(var i=0;i<46;i++){var cx=(r()*2-1)*z*1.8,cy=z*(HOR+0.10+r()*0.5),w=z*(0.05+r()*0.16),h=w*(0.14+r()*0.12);
  if(cx+w<v.x0||cx-w>v.x1||cy+h<v.y0||cy-h>v.y1)continue;
  for(var j=0;j<9;j++){var ox=(r()-.5)*w*1.4,oy=(r()-.2)*h*.9,rr=h*(0.5+r()*0.6);g.fillStyle=j%3?P.nuv:P.nuvS;g.globalAlpha=.55;g.beginPath();g.ellipse(cx+ox,cy+oy,rr*2,rr,0,0,6.3);g.fill()}
  g.globalAlpha=1}}}}
function layerMont(P,id,z,fn,cor,sombra,neve){return{id:id,z:z,desenhar:function(g,v){var yb=z*(HOR-0.01);ridgePath(g,v,z,fn,yb);
 var gr=g.createLinearGradient(0,z*(HOR+0.2),0,yb);gr.addColorStop(0,cor);gr.addColorStop(1,mix(cor,P.hor,.55));g.fillStyle=gr;g.fill();
 g.save();g.clip();var r=rng(z|0),st=Math.max(v.mpx*3,z*0.004);
 g.fillStyle=sombra;g.globalAlpha=.4;
 for(var x=Math.floor(v.x0/st)*st;x<v.x1;x+=st*3){var h=fn(x/z)*z;if(r()<.6){g.beginPath();g.moveTo(x,z*HOR+h);g.lineTo(x+st*(1+r()*3),z*HOR+h*(.2+r()*.3));g.lineTo(x-st,z*HOR);g.closePath();g.fill()}}
 g.globalAlpha=1;
 if(neve){g.fillStyle=P.neve;for(var x2=Math.floor(v.x0/st)*st;x2<v.x1;x2+=st){var xt=x2/z,hh=fn(xt);if(hh>0.075){var yb2=z*(HOR+hh*0.6+0.012*fbm(xt*140,4,3)),yt2=z*(HOR+hh);g.fillRect(x2,yb2,st*1.05,yt2-yb2)}}}
 g.restore()}}}
function layerColinas(P){return{id:"colinas",z:1600,desenhar:function(g,v){var z=1600,yb=z*(HOR-0.012);ridgePath(g,v,z,RF.col,yb);var gr=g.createLinearGradient(0,z*(HOR+0.04),0,yb);gr.addColorStop(0,P.col);gr.addColorStop(1,mix(P.col,P.hor,.45));g.fillStyle=gr;g.fill();
 var r=rng(31),st=Math.max(v.mpx*1.2,z*.0016);g.fillStyle=P.col2;g.beginPath();
 for(var x=Math.floor(v.x0/st)*st;x<v.x1;x+=st){var b=z*(HOR+RF.col(x/z)),h=z*(0.004+r()*.0055);g.moveTo(x-st*.6,b-z*.002);g.lineTo(x,b+h);g.lineTo(x+st*.6,b-z*.002)}
 g.fill();
 g.fillStyle=P.neb+".18)";g.fillRect(v.x0,z*(HOR-0.02),v.x1-v.x0,z*0.03)}}}
function layerLago(P){return{id:"lago",z:400,y:null,desenhar:function(g,v){var z=400,yh=z*HOR,yb=z*(HOR-0.14);
 var gr=g.createLinearGradient(0,yh,0,yb);gr.addColorStop(0,P.lago0);gr.addColorStop(1,P.lago1);g.fillStyle=gr;g.fillRect(v.x0,yb,v.x1-v.x0,yh-yb+z*0.0005);
 var P2=C._palMount||0;
 g.save();g.beginPath();g.rect(v.x0,yb,v.x1-v.x0,yh-yb);g.clip();
 [[RF.m2,P.m2,5000],[RF.m1,P.m1,12000]].forEach(function(m){var st=Math.max(v.mpx*2,z*.0007);g.fillStyle=m[1];g.globalAlpha=.55;g.beginPath();g.moveTo(v.x0,yh);
  for(var x=Math.floor(v.x0/st)*st;x<=v.x1+st;x+=st){var rip=Math.sin(x/z*900+3)*z*.0006;g.lineTo(x,yh-z*m[0](x/z)*0.9+rip)}g.lineTo(v.x1+st,yh);g.closePath();g.fill()});
 g.globalAlpha=1;
 var r=rng(55);for(var i=0;i<(v.vis?160:420);i++){var f=Math.pow(r(),1.7),y=yh-f*(yh-yb),w=z*(0.004+f*0.06)*(0.4+r()),x=v.x0+r()*(v.x1-v.x0);
  g.fillStyle=r()<.5?"rgba(255,255,255,.35)":"rgba(10,40,70,.28)";g.fillRect(x,y,w,z*(0.0003+f*0.0016))}
 g.restore()}}}
function layerJuncos(P){return{id:"juncos",z:45,desenhar:function(g,v){var z=45,base=z*-0.17;g.fillStyle=mix(P.junco,P.lago1,.3);g.fillRect(v.x0,base-z*.05,v.x1-v.x0,z*.05+0.1);
 var r=rng(12),st=Math.max(v.mpx*1.1,.05);g.lineWidth=Math.max(v.mpx*.9,.012);g.lineCap="round";
 [P.junco,P.junco2].forEach(function(c,ci){g.strokeStyle=c;g.beginPath();for(var x=Math.floor(v.x0/st)*st;x<v.x1;x+=st*(1.4+ci*.8)){var cl=fbm(x*.08,3,2),h=(.3+cl*1.6)*(.5+r()),bx=x+r()*st;g.moveTo(bx,base);g.quadraticCurveTo(bx+(r()-.5)*.3,base+h*.6,bx+(r()-.5)*.5,base+h)}g.stroke()})}}}
function layerAlvo(P){return{id:"alvo",z:3,desenhar:function(g,v){var z=3,r=rng(8),lw=Math.max(v.mpx,.003);
 // plataforma de rocha
 var top=function(x){return -0.6+.16*fbm(x*1.4,6,4)-.05*x};
 g.beginPath();g.moveTo(v.x0,v.y0-1);for(var x=v.x0;x<=v.x1;x+=Math.max(v.mpx*2,.01))g.lineTo(x,top(x));g.lineTo(v.x1,v.y0-1);g.closePath();
 var gr=g.createLinearGradient(0,-0.4,0,-1.6);gr.addColorStop(0,P.pedra);gr.addColorStop(1,P.pedra2);g.fillStyle=gr;g.fill();
 g.save();g.clip();g.lineWidth=lw;
 for(var i=0;i<(v.vis?90:260);i++){var y=-0.55-r()*1.3,x1=v.x0+r()*(v.x1-v.x0),l=.1+r()*.6;g.strokeStyle=r()<.5?"rgba(0,0,0,.22)":"rgba(255,240,220,.16)";g.beginPath();g.moveTo(x1,y);g.lineTo(x1+l,y+(r()-.5)*.05);g.stroke()}
 for(i=0;i<(v.vis?200:700);i++){g.fillStyle=r()<.5?P.pedra2:P.pedraL;g.globalAlpha=.5;g.fillRect(v.x0+r()*(v.x1-v.x0),-0.6-r()*1.4,.012+r()*.02,.008+r()*.012)}g.globalAlpha=1;g.restore();
 // marco de pedras
 var cx=0.1,by=top(cx)-0.02,es=[[0,0,.3,.11],[.02,.13,.24,.1],[-.01,.25,.18,.085],[.01,.35,.12,.07],[0,.43,.07,.05]];
 es.forEach(function(e,k){var ex=cx+e[0],ey=by+e[1]+.04;var g2=g.createLinearGradient(ex-e[2]/2,ey,ex+e[2]/2,ey);g2.addColorStop(0,P.pedraL);g2.addColorStop(1,P.pedra2);g.fillStyle=g2;g.beginPath();g.ellipse(ex,ey,e[2]/2,e[3]/2+.03,0,0,6.3);g.fill();
  g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=lw*1.5;g.stroke();for(var j=0;j<14;j++){g.fillStyle="rgba(0,0,0,.25)";g.fillRect(ex+(r()-.5)*e[2]*.8,ey+(r()-.5)*e[3],.006,.004)}});
 // poste e placa
 var px=.55,pb=top(px)-.02;g.fillStyle="#6b4a2c";g.fillRect(px-.025,pb,.05,.8);g.fillStyle="#8a6a40";g.fillRect(px-.025,pb,.012,.8);
 g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=lw;for(i=0;i<9;i++){g.beginPath();g.moveTo(px-.02+r()*.04,pb+r()*.8);g.lineTo(px-.02+r()*.04,pb+r()*.8);g.stroke()}
 g.fillStyle="#d8c08a";g.fillRect(px-.2,pb+.5,.4,.22);g.strokeStyle="#4a3520";g.lineWidth=lw*2;g.strokeRect(px-.2,pb+.5,.4,.22);
 v.texto("TRILHA DO LAGO",px,pb+.65,.045,"#3a2812","serif");v.texto("2,4 km  \u2192",px,pb+.57,.04,"#7a1d12","sans-serif");
 // flores e capim junto da base
 for(i=0;i<(v.vis?40:90);i++){var fx=v.x0+r()*(v.x1-v.x0),fy=top(fx)-.01,h=.05+r()*.16;g.strokeStyle=P.capim;g.lineWidth=lw*2;g.beginPath();g.moveTo(fx,fy);g.lineTo(fx+(r()-.5)*.05,fy+h);g.stroke();
  if(r()<.5){g.fillStyle=r()<.7?P.flor:P.flor2;g.beginPath();g.arc(fx+(r()-.5)*.05,fy+h,.014+r()*.01,0,6.3);g.fill();g.fillStyle="#7a4a10";g.beginPath();g.arc(fx,fy+h,.005,0,6.3);g.fill()}}}}}
function layerCapim(P){return{id:"capim",z:1.8,desenhar:function(g,v){var z=1.8,r=rng(3),st=Math.max(v.mpx*1.5,.012),lw=Math.max(v.mpx*1.6,.01);g.lineCap="round";
 [P.capim,P.capim2].forEach(function(c,ci){g.strokeStyle=c;g.lineWidth=lw*(1+ci*.4);g.beginPath();
  for(var x=Math.floor(v.x0/st)*st;x<v.x1;x+=st*(ci?2:1.2)){var edge=Math.abs(x)>0.35?1:0.15,h=(.08+r()*.5)*edge*(1+ci*.4);if(h<.05&&r()<.7)continue;var by=-.9-.3*r();g.moveTo(x,by);g.quadraticCurveTo(x+(r()-.5)*.12,by+h*.6,x+(r()-.35)*.2,by+h)}
  g.stroke()});
 for(var i=0;i<14;i++){var fx=(r()<.5?-1:1)*(.45+r()*.5),fy=-.3-r()*.5;g.strokeStyle=P.capim;g.lineWidth=lw;g.beginPath();g.moveTo(fx,-1.2);g.lineTo(fx,fy);g.stroke();
  for(var j=0;j<8;j++){g.fillStyle=P.flor;g.beginPath();g.ellipse(fx+Math.cos(j*.785)*.035,fy+Math.sin(j*.785)*.035,.028,.014,j*.785,0,6.3);g.fill()}g.fillStyle="#8a4b10";g.beginPath();g.arc(fx,fy,.016,0,6.3);g.fill()}}}}
function camadas(v){var P=PAL[v];return[layerCeu(P),layerMont(P,"m1",12000,RF.m1,P.m1,P.m1s,true),layerMont(P,"m2",5000,RF.m2,P.m2,P.m2s,false),layerColinas(P),layerLago(P),layerJuncos(P),layerAlvo(P),layerCapim(P)]}
function def(vari){var d={id:"paisagem",nome:"Paisagem",desc:"Lago e montanhas com rochas, uma trilha e flores bem perto.",dica:"Para tudo nítido, feche o diafragma e foque no hiperfocal; para destacar as flores, abra o diafragma.",
 ev:15,variantes:[{id:"dia",nome:"Dia",ev:15},{id:"pordosol",nome:"Pôr do sol",ev:11}],duracao:8,alvo:{nome:"Marco de pedras",dist:3,altura:.9,largura:.9},fundo:{dist:5000},velocidadeAlvo:0,
 alvoPos:function(){return{x:.1,y:-.2,z:3}}};
 d.camadas=[];["dia","pordosol"].forEach(function(id){});return d}
var D=def();var byV={dia:camadas("dia"),pordosol:camadas("pordosol")};
var all=byV.dia.map(function(L,i){return{id:L.id,z:L.z,y:L.y,desenhar:function(g,v){return(byV[v.variante]||byV.dia)[i].desenhar(g,v)}}});
D.camadas=all;C.registrar(D);
})();
