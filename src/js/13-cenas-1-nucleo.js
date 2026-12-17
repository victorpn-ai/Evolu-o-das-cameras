;(function(){
"use strict";
/* ===== Motor das cenas (parte 1): física, sensores, registro, métricas. Contrato: docs/CENAS-API.md =====
   Independente do resto do site: só usa window/DOM padrão. */
var G=(typeof window!=="undefined")?window:globalThis;
var C=G.CENAS=G.CENAS||{};
var PI=Math.PI,R2D=180/PI,D2R=PI/180,log2=Math.log2||function(x){return Math.log(x)/Math.LN2};
function cl(x,a,b){return x<a?a:x>b?b:x}
function fmt(x,d){return (+x).toFixed(d==null?1:d).replace(".",",")}

/* ---------- física (funções puras; distâncias em m, focal/sensor em mm) ---------- */
var fis={
 evCamera:function(f,t,iso){return log2(f*f/t)-log2(iso/100)},
 exposicao:function(evCena,f,t,iso){return evCena-fis.evCamera(f,t,iso)},
 fovH:function(w,focal){return 2*Math.atan(w/(2*focal))*R2D},
 cdc:function(focal,N,foco,d){ // disco de confusão no sensor (mm)
  var F=focal,s=Math.max(foco*1000,F*1.01),D=d*1000;
  if(!isFinite(s)&&!isFinite(D))return 0;
  if(!isFinite(s))return F*F/(N*D);
  if(!isFinite(D))return F*F/(N*(s-F));
  return F*F*Math.abs(D-s)/(N*D*(s-F))},
 limite:function(sn){return sn.diag/1500}, // maior disco de confusão "nítido" (mm)
 hiperfocal:function(focal,N,sn){return(focal*focal/(N*fis.limite(sn))+focal)/1000},
 dof:function(focal,N,foco,sn){
  var F=focal,H=fis.hiperfocal(F,N,sn)*1000,s=Math.max(foco*1000,F*1.01);
  if(!isFinite(s))return{perto:H/2000,longe:Infinity,total:Infinity};
  var perto=s*(H-F)/(H+s-2*F),longe=s>=H?Infinity:s*(H-F)/(H-s);
  return{perto:perto/1000,longe:longe/1000,total:longe===Infinity?Infinity:(longe-perto)/1000}},
 borraMov:function(focal,v,t,d){return focal*v*t/d}, // mm no sensor
 difracao:function(N){return 2.44*0.00055*N}, // disco de Airy (mm)
 equivalente:function(focal,N,iso,sn){return{focal:focal*sn.crop,f:N*sn.crop,iso:iso*sn.crop*sn.crop}}
};
C.fisica=fis;

/* ---------- sensores ---------- */
var TAB={"35mm":[36,24,.3,12.5,"filme"],"Full frame":[36,24,.16,13.5,"digital"],"APS-H":[28.7,19.1,.2,12.8,"digital"],"APS-C":[23.5,15.6,.24,12.5,"digital"],
 "Micro 4/3":[17.3,13,.31,11.8,"digital"],"1,5″":[18.7,14,.3,11.5,"digital"],"1″":[13.2,8.8,.43,11,"digital"],"2/3″":[8.8,6.6,.6,10.2,"digital"],
 "1/1,7″":[7.6,5.7,.72,9.8,"digital"],"1/1,8″":[7.2,5.3,.75,9.6,"digital"],"1/2,3″":[6.17,4.55,.88,9,"digital"],"≤1/2,7″":[5.37,4.04,1,8.5,"digital"],
 "Médio formato":[56,41.5,.12,13,"filme"],"Outros filmes":[17,13,.6,9.5,"filme"],"Instantâneo":[62,46,.4,7.5,"filme"]};
function mkS(id,w,h,ru,dr,tipo,nome){return{id:id,nome:nome||id,w:w,h:h,diag:Math.hypot(w,h),crop:43.2666/Math.hypot(w,h),ruido:ru,dr:dr,tipo:tipo,area:w*h}}
C.sensor=function(fm){var t=TAB[fm]||TAB["APS-C"];return mkS(TAB[fm]?fm:"APS-C",t[0],t[1],t[2],t[3],t[4],(fm||"APS-C")+" "+t[0]+"×"+t[1]+" mm")};
function num(s){return parseFloat(String(s).replace(",","."))}
C.sensorDeCamera=function(c){
 c=c||{};var s=String(c.s||""),fm=c.fm||"APS-C",b=C.sensor(fm),w=b.w,h=b.h,film=/^Filme/.test(s)||b.tipo==="filme"&&!/CMOS|CCD|Sensor/.test(s),m;
 if(fm==="APS-C"&&/Canon/.test(c.b||""))w=22.3,h=14.9;
 if(/Foveon/.test(s))w=20.7,h=13.8;
 if(fm==="Médio formato"){if(film)w=56,h=41.5;else w=43.8,h=32.9}
 if(m=s.match(/(\d+(?:[.,]\d+)?)\s*[×x]\s*(\d+(?:[.,]\d+)?)\s*(mm|cm)/)){var a=num(m[1]),d=num(m[2]),u=m[3]==="cm"?10:1;w=Math.max(a,d)*u;h=Math.min(a,d)*u}
 else if(film&&(m=s.match(/(?:120|620)\D+(\d)[×x](\d(?:,\d)?)/))){var q=num(m[2]);w=56*(q>6?q/6:1);h=q<6?41.5:56;if(q>6)w=56*q/6,h=56}
 else if(/Filme APS/.test(s))w=30.2,h=16.7;
 else if(/Instax|instantâneo/i.test(s))w=62,h=46;
 if(/SX-70|i-Type/.test(s))w=h=79;
 var r=mkS(fm,w,h,b.ruido,b.dr,film?"filme":"digital",fm+" "+w+"×"+h+" mm");r.tipo=film?"filme":"digital";return r};

/* ---------- registro de cenas ---------- */
var REG={};C.lista=[];C._reg=REG;
C.registrar=function(d){
 if(!d||!d.id)throw new Error("cena sem id");
 var vs=(d.variantes&&d.variantes.length?d.variantes:[{id:"padrao",nome:"Padrão",ev:d.ev}]).map(function(v){return{id:v.id,nome:v.nome||v.id,ev:v.ev!=null?v.ev:d.ev}});
 var pub={id:d.id,nome:d.nome||d.id,desc:d.desc||"",dica:d.dica||"",ev:d.ev!=null?d.ev:vs[0].ev,variantes:vs,duracao:d.duracao||8,
  alvo:Object.assign({nome:"Alvo",dist:5,altura:1,largura:1},d.alvo),fundo:Object.assign({dist:50},d.fundo),velocidadeAlvo:d.velocidadeAlvo||0};
 REG[d.id]={def:d,pub:pub};
 for(var i=0;i<C.lista.length;i++)if(C.lista[i].id===d.id){C.lista[i]=pub;return pub}
 C.lista.push(pub);return pub};
C.cena=function(id){return REG[id]?REG[id].pub:null};

/* ---------- parâmetros normalizados ---------- */
var MIRA_X=25,MIRA_Y=18;
function norm(o){
 o=o||{};var r=REG[o.cena]||REG[C.lista[0]&&C.lista[0].id];if(!r)throw new Error("nenhuma cena registrada");
 var pub=r.pub,v=pub.variantes[0];for(var i=0;i<pub.variantes.length;i++)if(pub.variantes[i].id===o.variante)v=pub.variantes[i];
 var sn=o.sensor&&o.sensor.w?o.sensor:C.sensor(typeof o.sensor==="string"?o.sensor:"Full frame");
 var p={o:o,def:r.def,pub:pub,variante:v.id,evCena:v.ev,sensor:sn,focal:cl(+o.focal||50,2,2000),f:cl(+o.f||5.6,0.7,128),t:cl(+o.t||1/125,1e-5,600),
  iso:cl(+o.iso||100,6,1e6),foco:o.foco==null?pub.alvo.dist:+o.foco,mira:{x:cl(+(o.mira&&o.mira.x)||0,-1.5,1.5),y:cl(+(o.mira&&o.mira.y)||0,-1.5,1.5)},
  tremor:o.tremor==null?1:+o.tremor,pan:cl(+o.pan||0,0,1),tempo:+o.tempo||0,semente:(o.semente==null?1234:o.semente)|0,
  vinheta:cl(+o.vinheta||0,0,1),nitidez:o.nitidez==null?1:cl(+o.nitidez,0,1),lamelas:o.lamelas|0,qualidade:o.qualidade==="visor"?"visor":"foto"};
 if(!(p.foco>0))p.foco=pub.alvo.dist;
 var fl=o.filme||{};p.filme={iso:+fl.iso||400,cor:fl.cor!==false,grao:fl.grao==null?1:+fl.grao};
 if(sn.tipo==="filme")p.iso=p.filme.iso;
 return p}
function alvoPos(p,t){var d=p.def,a=d.alvoPos?d.alvoPos(t==null?p.tempo:t,p.variante):null;
 return a?{x:a.x||0,y:a.y||0,z:a.z||p.pub.alvo.dist}:{x:0,y:0,z:p.pub.alvo.dist}}
C._norm=norm;C._alvoPos=alvoPos;
C.posicaoAlvo=function(id,tempo,vari){var r=REG[id];if(!r)return{x:0,y:0};var p=norm({cena:id,variante:vari,tempo:tempo});var a=alvoPos(p);
 return{x:Math.atan(a.x/a.z)*R2D/MIRA_X,y:Math.atan(a.y/a.z)*R2D/MIRA_Y}};

/* ---------- ruído: desvio relativo em tom médio ---------- */
function sigmaMedio(p){var sn=p.sensor,g=p.iso/100/Math.max(sn.area/864,.01);return 0.02*Math.sqrt(g*0.18)*(sn.tipo==="filme"?0.8:1)}
C._sigmaMedio=sigmaMedio;

/* ---------- métricas (sem desenhar) ---------- */
C.metricas=function(o){
 var p=norm(o),sn=p.sensor,F=p.focal,kPx=1000/sn.w,al=p.pub.alvo,ap=alvoPos(p),dist=ap.z;
 var evK=fis.evCamera(p.f,p.t,p.iso),expo=p.evCena-evK,dof=fis.dof(F,p.f,p.foco,sn),hip=fis.hiperfocal(F,p.f,sn);
 var cT=fis.cdc(F,p.f,p.foco,dist)*kPx,fd=p.pub.fundo.dist,cF=fis.cdc(F,p.f,p.foco,fd)*kPx;
 var feq=F*sn.crop,tremPx=p.tremor*0.8*feq*p.t;
 var vAlvo=p.pub.velocidadeAlvo,movPx=fis.borraMov(F,vAlvo*(1-p.pan),p.t,dist)*kPx;
 var tx=Math.tan(p.mira.x*MIRA_X*D2R),ty=Math.tan(p.mira.y*MIRA_Y*D2R);
 var u=F*(ap.x/dist-tx),vv=F*(ap.y/dist-ty),hw=al.largura/2*F/dist,hh=al.altura/2*F/dist,W2=sn.w/2,H2=sn.h/2;
 var dentro=Math.abs(u)<=W2&&Math.abs(vv)<=H2;
 var inter=!(u+hw<-W2||u-hw>W2||vv+hh<-H2||vv-hh>H2),cort=inter&&(u-hw<-W2||u+hw>W2||vv-hh<-H2||vv+hh>H2);
 var dif=fis.difracao(p.f)*kPx,lente=sn.diag*0.00018*Math.pow(4/p.f,2)*(2-p.nitidez)*kPx;
 var tot=Math.sqrt(cT*cT+movPx*movPx+tremPx*tremPx+dif*dif+lente*lente);
 var sg=sigmaMedio(p),ruido=cl(sg/0.1,0,1);
 var med=Math.log(0.18)/Math.LN2+expo,sd=1.8,Phi=function(z){return 0.5*(1+erf(z/Math.SQRT2))};
 var cA=1-Phi((Math.log(0.9)/Math.LN2-med)/sd),cB=Phi((-p.sensor.dr+1.5-med)/sd);
 var m={evCena:p.evCena,evCamera:evK,expo:expo,fovH:fis.fovH(sn.w,F),fovV:fis.fovH(sn.h,F),dof:dof,hiperfocal:hip,
  alvo:{nome:al.nome,dist:dist,desfoquePx:cT,nitido:1/(1+Math.pow(tot/2,2)),noQuadro:dentro,cheio:Math.min(1,al.altura*F/dist/sn.h),cortado:cort,pos:{x:u/W2,y:vv/H2},borraoPx:tot},
  fundo:{dist:fd,desfoquePx:cF},borraMovPx:movPx,borraTremorPx:tremPx,ruido:ruido,clipAlto:cA,clipBaixo:cB,notas:[]};
 m.notas=notas(m,p);return m};
function erf(x){var s=x<0?-1:1;x=Math.abs(x);var t=1/(1+0.3275911*x);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x))}
function notas(m,p){var n=[],e=m.expo,F=p.focal,feq=F*p.sensor.crop;
 if(Math.abs(e)<0.4)n.push("Exposição correta.");
 else if(e>=1.2)n.push("Foto muito clara ("+fmt(e)+" passos acima): os brancos estouraram. Feche o diafragma, use tempo mais curto ou ISO menor.");
 else if(e>0)n.push("Foto um pouco clara ("+fmt(e)+" passo(s) acima).");
 else if(e<=-1.2)n.push("Foto muito escura ("+fmt(-e)+" passos abaixo). Abra o diafragma, use tempo mais longo ou suba o ISO.");
 else n.push("Foto um pouco escura ("+fmt(-e)+" passo(s) abaixo).");
 n.push("Campo de visão: "+fmt(m.fovH)+"° × "+fmt(m.fovV)+"°"+(p.sensor.crop>1.05?" (equivale a "+Math.round(feq)+" mm em full frame).":"."));
 if(m.alvo.desfoquePx>2)n.push("O alvo ("+m.alvo.nome+", a "+fmt(m.alvo.dist)+" m) está fora de foco: foco a "+(isFinite(p.foco)?fmt(p.foco)+" m":"infinito")+". Ajuste o foco ou feche o diafragma.");
 else n.push("O alvo está em foco.");
 n.push("Profundidade de campo: de "+fmt(m.dof.perto,2)+" m até "+(isFinite(m.dof.longe)?fmt(m.dof.longe,2)+" m":"o infinito")+" (hiperfocal "+fmt(m.hiperfocal)+" m).");
 if(m.fundo.desfoquePx>8)n.push("Fundo bem desfocado ("+Math.round(m.fundo.desfoquePx)+" px): o alvo se destaca.");
 else if(m.fundo.desfoquePx<1.5)n.push("O fundo também está nítido: abra o diafragma ou use focal maior para desfocá-lo.");
 if(m.borraMovPx>2)n.push("O alvo em movimento ficou borrado ("+Math.round(m.borraMovPx)+" px). Use tempo mais curto ou acompanhe o movimento (pan).");
 else if(p.pan>0.6&&p.pub.velocidadeAlvo)n.push("Panorâmica: alvo congelado e fundo riscado.");
 if(m.borraTremorPx>1.5)n.push("Tremor de mão ("+fmt(m.borraTremorPx)+" px): use tempo de "+"1/"+Math.round(feq)+" s ou mais curto, ou tripé.");
 if(m.ruido>0.45)n.push("ISO alto para este sensor: muito ruído"+(p.sensor.tipo==="filme"?" (grão)":"")+".");
 if(p.f>=16*p.sensor.crop/1.5&&p.f>=11)n.push("Abertura muito fechada: a difração suaviza a imagem.");
 return n}
})();
;(function(){
"use strict";
/* ===== Motor das cenas (parte 2): desenho por camadas, desfoque, luzes, exposição, ruído ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,fis=C.fisica,R2D=180/Math.PI,D2R=Math.PI/180;
function cl(x,a,b){return x<a?a:x>b?b:x}
/* utilidades para as cenas */
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function vn(x,seed){var i=Math.floor(x),f=x-i,r=function(n){return rng(n*7919+seed*104729+13)()},u=f*f*(3-2*f);return r(i)*(1-u)+r(i+1)*u}
function fbm(x,seed,o){var s=0,a=.5,f=1;for(var i=0;i<(o||4);i++){s+=a*vn(x*f,seed+i*17);a*=.5;f*=2}return s}
function hex(c){if(typeof c!=="string")return c;var m=c.replace("#","");if(m.length===3)m=m[0]+m[0]+m[1]+m[1]+m[2]+m[2];return[parseInt(m.substr(0,2),16),parseInt(m.substr(2,2),16),parseInt(m.substr(4,2),16)]}
function mix(a,b,t){a=hex(a);b=hex(b);return"rgb("+Math.round(a[0]+(b[0]-a[0])*t)+","+Math.round(a[1]+(b[1]-a[1])*t)+","+Math.round(a[2]+(b[2]-a[2])*t)+")"}
C.util={rng:rng,hash:hash,ruido:vn,fbm:fbm,mix:mix,hex:hex};

var pool={};
function canvas(w,h,k){w=Math.max(1,w|0);h=Math.max(1,h|0);var c=pool[k];if(!c){c=pool[k]=document.createElement("canvas");c._x=c.getContext("2d",{willReadFrequently:true})}
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}else c._x.clearRect(0,0,w,h);return c}
function fresh(w,h){var c=document.createElement("canvas");c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c}
var SRGB=new Float32Array(256);for(var i=0;i<256;i++){var x=i/255;SRGB[i]=x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)}
var ENC=new Uint8Array(4097);for(i=0;i<=4096;i++){var y=i/4096;ENC[i]=Math.round(255*(y<=.0031308?12.92*y:1.055*Math.pow(y,1/2.4)-.055))}

/* média de várias cópias deslocadas (desfoque/rastro) */
function taps(src,dst,offs,w,h){var g=dst.getContext("2d");g.clearRect(0,0,w,h);g.globalCompositeOperation="source-over";
 for(var i=0;i<offs.length;i++){g.globalAlpha=1/(i+1);g.drawImage(src,offs[i][0],offs[i][1])}g.globalAlpha=1;return dst}
function discOffs(r){if(r<.3)return[[0,0]];var o=[[0,0]],n=r<1?4:8;for(var i=0;i<n;i++)o.push([Math.cos(i*6.2832/n)*r*.8,Math.sin(i*6.2832/n)*r*.8]);if(r>=1.6)for(i=0;i<n;i++)o.push([Math.cos((i+.5)*6.2832/n)*r*.4,Math.sin((i+.5)*6.2832/n)*r*.4]);return o}
function lineOffs(dx,dy,n){var o=[];for(var i=0;i<n;i++){var u=n>1?i/(n-1)-.5:0;o.push([dx*u,dy*u])}return o}

function render(cv,o){
 var p=C._norm(o),W=cv.width,H=cv.height,sn=p.sensor,F=p.focal,k=W/sn.w,vis=p.qualidade==="visor",m=C.metricas(o);
 var comp=canvas(W,H,"comp"),cx=comp._x,al=p.pub.alvo;
 var tx0=Math.tan(p.mira.x*25*D2R),ty0=Math.tan(p.mira.y*18*D2R);
 var camadas=(p.def.camadas||[]).slice().sort(function(a,b){return b.z-a.z});
 var ap0=C._alvoPos(p,p.tempo-p.t/2),ap1=C._alvoPos(p,p.tempo+p.t/2),dTotal=(ap1.x/ap1.z-ap0.x/ap0.z)*F*k;
 var feq=F*sn.crop,lente=sn.diag*0.00018*Math.pow(4/p.f,2)*(2-p.nitidez),dif=fis.difracao(p.f);
 var t00=performance.now();
 camadas.forEach(function(L){
  var z=L.z,S=F*k/z;
  var rMm=Math.sqrt(Math.pow(fis.cdc(F,p.f,p.foco,L.zFoco||z),2)+lente*lente+dif*dif),r=rMm*k/2;
  var smearL=0,mov=!!L.movel,K=1;
  if(!mov&&p.pan>0&&dTotal)smearL=Math.abs(dTotal)*p.pan;
  if(mov){var rel=Math.abs(dTotal)*(1-p.pan);K=cl(Math.ceil(rel/(vis?6:3)),1,vis?4:12);if(L.anim)K=Math.max(K,vis?2:6)}
  var dtExp=p.t;
  var s=1;if(r>=1.2){s=Math.pow(2,Math.floor(Math.log(r/1.2)/Math.LN2));s=Math.min(s,16)}
  var mg=Math.ceil(r*2.2+smearL/2+2),rw=Math.ceil((W+2*mg)/s),rh=Math.ceil((H+2*mg)/s);
  var x0=z*(tx0-(W/2+mg)/(F*k)),x1=z*(tx0+(W/2+mg)/(F*k)),y1=z*(ty0+(H/2+mg)/(F*k)),y0=z*(ty0-(H/2+mg)/(F*k));
  if(L.y&&(L.y[1]<y0||L.y[0]>y1))return;
  var raw=canvas(rw,rh,"raw"),acc=K>1?canvas(rw,rh,"acc"):null,lights=[];
  for(var q=0;q<K;q++){
   var tq=p.tempo+(K>1?(q/(K-1)-.5)*p.t:0),shiftPx=mov&&K>1?-p.pan*(q/(K-1)-.5)*dTotal:0;
   var g=raw._x;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,rw,rh);g.save();
   g.setTransform(S/s,0,0,-S/s,(W/2-F*tx0*k+mg+shiftPx)/s,(H/2+F*ty0*k+mg)/s);
   var v={x0:x0,x1:x1,y0:y0,y1:y1,S:S/s,mpx:1/(S/s),z:z,tempo:tq,dt:dtExp,variante:p.variante,W:W,H:H,qual:p.qualidade,vis:vis,rng:rng,util:C.util,
    luz:function(x,y,rm,cor,inten){lights.push({x:x,y:y,r:rm,c:hex(cor||"#ffffff"),i:(inten==null?10:inten)/K})},
    texto:function(t,x,y,tam,cor,fonte){g.save();g.scale(1,-1);g.font=tam+"px "+(fonte||"sans-serif");g.fillStyle=cor;g.textAlign="center";g.textBaseline="middle";g.fillText(t,x,-y);g.restore()}};
   L.desenhar(g,v);g.restore();
   if(K>1){var a2=acc._x;a2.globalCompositeOperation="lighter";a2.globalAlpha=1/K;a2.drawImage(raw,0,0);a2.globalAlpha=1;a2.globalCompositeOperation="source-over"}
   }
  var src=K>1?acc:raw;
  if(smearL>.8){var t1=canvas(rw,rh,"t1"),n=Math.min(vis?10:24,Math.ceil(smearL/s/2)+1);taps(src,t1,lineOffs(smearL/s,0,n),rw,rh);src=t1}
  if(r>.3){var t2=canvas(rw,rh,"t2");taps(src,t2,discOffs(r/s),rw,rh);src=t2}
  cx.imageSmoothingEnabled=true;cx.drawImage(src,-mg,-mg,rw*s,rh*s);
  /* luzes: discos de bokeh (energia conservada, brilho limitado ao 8 bits) */
  var base=[W/2-F*tx0*k,H/2+F*ty0*k];
  cx.globalCompositeOperation="lighter";
  lights.forEach(function(l){var px=base[0]+l.x*S,py=base[1]-l.y*S,r0=Math.max(.6,l.r*S),rho=Math.sqrt(r0*r0+r*r);
   if(px<-rho||px>W+rho||py<-rho||py>H+rho)return;
   var b=cl(l.i*Math.pow(r0/rho,2)*(r>r0?1.6:1)+.15,0,1),c=l.c;
   cx.fillStyle="rgba("+c[0]+","+c[1]+","+c[2]+","+b.toFixed(3)+")";cx.beginPath();
   var nl=p.lamelas;if(nl>=3){for(var j=0;j<nl;j++){var an=j*6.2832/nl+.4;cx.lineTo(px+Math.cos(an)*rho,py+Math.sin(an)*rho)}}else cx.arc(px,py,rho,0,6.2832);
   cx.fill()});
  cx.globalCompositeOperation="source-over"});
 /* tremor: rastro do quadro todo */
 var trem=m.borraTremorPx*W/1000;
 if(trem>.6){var rr=rng(p.semente*31+7),ang=rr()*6.2832,t3=canvas(W,H,"t3");taps(comp,t3,lineOffs(Math.cos(ang)*trem,Math.sin(ang)*trem,Math.min(vis?6:20,Math.ceil(trem)+1)),W,H);comp=t3}
 var tp=performance.now();post(cv,comp,p,m,W,H,vis);m._ms={camadas:tp-t00,post:performance.now()-tp};return m}

function post(cv,comp,p,m,W,H,vis){
 var im=comp.getContext("2d").getImageData(0,0,W,H),d=im.data,sn=p.sensor,film=sn.tipo==="filme",gain=Math.pow(2,m.expo),r=rng(p.semente*977+13);
 var sg=C._sigmaMedio(p)*(film?1.25:1),floor=Math.pow(2,-sn.dr+1),x0=film?.5:.8;
 var TN=new Uint8Array(4097),SD=new Float32Array(1025),j;
 for(j=0;j<=4096;j++)TN[j]=ENC[(tone(j/512,x0,floor)*4096)|0];
 for(j=0;j<=1024;j++){var lm=j/512;SD[j]=Math.sqrt(sg*sg/0.18*lm+sg*sg*.02+floor*floor*.05)}
 var cx=W/2,cy=H/2,rmax=cx*cx+cy*cy,vg=p.vinheta*cl((5.6-p.f)/4.2,0,1)+.12*(1-cl(sn.w/(sn.w*.7),0,1))*0+.1;
 var clipA=0,clipB=0,N=W*H,bw=!p.filme.cor&&film,gs=film?Math.max(1,Math.round(p.filme.grao*(p.iso/400)*1.2)):1;
 var nr=new Float32Array(Math.ceil(W/gs)+1),nc1=new Float32Array(W/2+2),nc2=new Float32Array(W/2+2),y,x,i;
 var gn=function(){return(r()+r()-1)*3.4};
 for(y=0;y<H;y++){
  if(y%gs===0)for(x=0;x<nr.length;x++)nr[x]=gn();
  if((y&1)===0)for(x=0;x<nc1.length;x++){nc1[x]=gn()*.3;nc2[x]=gn()*.3}
  var dy=y-cy,dy2=dy*dy;
  for(x=0;x<W;x++){i=(y*W+x)*4;var dx=x-cx,vv=gain*(1-vg*(dx*dx+dy2)/rmax);
   var R=SRGB[d[i]]*vv,Gc=SRGB[d[i+1]]*vv,B=SRGB[d[i+2]]*vv;
   if(bw)R=Gc=B=.2126*R+.7152*Gc+.0722*B;
   var lum=.2126*R+.7152*Gc+.0722*B,li=lum*512,sd=SD[li>1024?1024:li|0],n0=nr[(x/gs)|0]*sd;
   if(film){var env=Math.sqrt(lum>1?0:lum*(1.2-lum))*.6+.15;n0=nr[(x/gs)|0]*sg*.9*env*1.25;R+=n0;Gc+=n0;B+=n0}
   else{R+=n0+nc1[x>>1]*sd;Gc+=n0;B+=n0+nc2[x>>1]*sd}
   var a1=(R*512)|0,a2=(Gc*512)|0,a3=(B*512)|0;
   d[i]=TN[a1<0?0:a1>4096?4096:a1];d[i+1]=TN[a2<0?0:a2>4096?4096:a2];d[i+2]=TN[a3<0?0:a3>4096?4096:a3];d[i+3]=255;
   var Lm=d[i+1];if(Lm>=250)clipA++;else if(Lm<=4)clipB++}}
 cv.getContext("2d").putImageData(im,0,0);
 m.clipAlto=clipA/N;m.clipBaixo=clipB/N}
function tone(x,x0,floor){if(x<=floor*.5)return 0;if(x<x0)return x<floor?x*x/floor*.5:x;var t=(x-x0)/(1-x0);return x0+(1-x0)*(t/(1+t))}
C.render=function(cv,o){return render(cv,o)};
})();
