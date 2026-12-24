/* ===== Fotografar · 2/5 · perfil da câmera (limites típicos), lentes (catálogo, genéricas, embutida) e exposição automática ===== */
(function(){
"use strict";
const JG=window.JG,U=JG.u,E=JG.esc,clamp=U.clamp,log2=U.log2,vir=U.vir;
const NOME=c=>typeof qn==="function"?qn(c):c.n;
const sensorDe=c=>{try{return window.CENAS.sensorDeCamera(c)}catch(e){return null}};

/* ============ lentes ============ */
/* abertura máxima numa focal (zoom: interpolação em log entre as pontas; bifocal: duas posições) */
function abAt(L,focal){
 if(L.pontos&&L.pontos.length>1){return Math.abs(focal-L.pontos[0])<=Math.abs(focal-L.pontos[1])?L.abMax:L.abMaxTele}
 if(!(L.fmax>L.fmin*1.001)||L.abMaxTele===L.abMax)return L.abMax;
 const k=clamp((Math.log(focal)-Math.log(L.fmin))/(Math.log(L.fmax)-Math.log(L.fmin)),0,1);
 return L.abMax*Math.pow(L.abMaxTele/L.abMax,k)}
const r1=x=>Math.round(x*10)/10;
function descLente(L){
 const ab=L.abMax===L.abMaxTele?U.fN(L.abMax):U.fN(L.abMax)+"–"+vir(r1(L.abMaxTele));
 if(L.pontos)return L.pontos.map(x=>U.fMm(x)).join(" / ")+" "+ab;
 return(L.fmin===L.fmax?U.fMm(L.fmin):vir(r1(L.fmin))+"–"+U.fMm(L.fmax))+" "+ab}
function lente(o){
 const L=Object.assign({tipo:"fixa",fmin:50,fmax:50,abMax:2.8,abMaxTele:null,abMin:22,minFoco:0.5,lamelas:7,vinheta:.15,nitidez:.94,is:0,origem:"generica",encaixe:"",adaptada:false,travaAb:false,pontos:null,nome:""},o);
 if(L.abMaxTele==null)L.abMaxTele=L.abMax;
 L.abMin=Math.max(L.abMin,L.abMax*1.4);
 L.abAt=f=>abAt(L,f);L.desc=descLente(L);
 if(!L.nome)L.nome=L.desc;
 return L}

/* ----- lente embutida: lê o texto do campo "m" ("Zoom 28–140mm f/2.8–4.5 (equiv.)", "Lente fixa 35mm f/2.8", "Lente bifocal 38/80 mm f/3.7–7.3", "Zoom até 115 mm"…) ----- */
const NUM="(\\d+(?:[.,]\\d+)?)",DASH="\\s*[–—-]\\s*";
const pf=s=>parseFloat(String(s).replace(",","."));
function parseTexto(m){
 m=String(m||"");const r={equiv:/equiv/i.test(m),bifocal:null,zoom:null,prime:null,ab:null,abT:null,ate:null,semNumeros:false,realNoParenteses:false};
 let x;
 if(x=m.match(new RegExp("bifocal\\s*"+NUM+"\\s*/\\s*"+NUM+"\\s*mm","i")))r.bifocal=[pf(x[1]),pf(x[2])];
 else if(x=m.match(new RegExp("zoom\\s*"+NUM+DASH+NUM+"\\s*mm","i")))r.zoom=[pf(x[1]),pf(x[2])];
 else if(x=m.match(new RegExp("zoom\\s*at[eé]\\s*"+NUM+"\\s*mm","i")))r.ate=pf(x[1]);
 else if(x=m.match(new RegExp(NUM+"\\s*mm","i")))r.prime=pf(x[1]);
 if(/\(\s*equiv\.?\s*\d/i.test(m)){r.realNoParenteses=true}
 if(x=m.match(new RegExp("f\\s*/\\s*"+NUM+"(?:"+DASH+NUM+")?","i"))){r.ab=pf(x[1]);if(x[2])r.abT=pf(x[2])}
 r.semNumeros=!r.bifocal&&!r.zoom&&r.ate==null&&r.prime==null;
 return r}
function lenteEmbutida(c,sn){
 const t=parseTexto(c.m),crop=sn.crop||1,diag=sn.diag||43.3;
 const compactoDigital=sn.tipo==="digital"&&crop>=1.75;
 /* "equiv." (ou compacta digital de sensor pequeno sem a palavra): os números são equivalentes em 35 mm; "(equiv. 28mm)" depois do número real quer dizer o contrário */
 const eq=!t.realNoParenteses&&(t.equiv||compactoDigital);
 const real=v=>eq?v/crop:v;
 const minAb=crop>=4?8:crop>=2?11:crop>=1?16:22;
 let o={nome:"",origem:"embutida",tipo:"fixa",minFoco:crop>=3?0.05:0.4,lamelas:crop>=2?0:7,is:0,vinheta:.08,nitidez:.93};
 const film35=sn.tipo==="filme"&&crop>0.9&&crop<1.1;
 const abPadrao=crop>=4?3.2:film35?3.5:2.8;
 let aprox=false;
 if(t.bifocal){o.tipo="bifocal";o.pontos=t.bifocal.map(real);o.fmin=o.pontos[0];o.fmax=o.pontos[1];o.abMax=t.ab||3.5;o.abMaxTele=t.abT||t.ab||6.5}
 else if(t.zoom){o.tipo="zoom";o.fmin=real(t.zoom[0]);o.fmax=real(t.zoom[1]);o.abMax=t.ab||abPadrao;o.abMaxTele=t.abT||t.ab||o.abMax*Math.sqrt(t.zoom[1]/t.zoom[0])}
 else if(t.ate!=null){aprox=true;const a=film35?38:Math.min(38,t.ate/2.2);o.tipo="zoom";o.fmin=real(a);o.fmax=real(t.ate);o.abMax=t.ab||4.5;o.abMaxTele=t.abT||t.ab||Math.round(4.5*Math.sqrt(t.ate/a)*10)/10}
 else if(t.prime!=null){o.fmin=o.fmax=real(t.prime);o.abMax=t.ab||abPadrao;o.abMaxTele=o.abMax}
 else{ /* sem números: aproxima pela categoria (aviso na interface) */
  aprox=true;
  if(/bifocal/i.test(c.m)){o.tipo="bifocal";o.pontos=[38,/wide/i.test(c.m)?65:70];o.fmin=o.pontos[0];o.fmax=o.pontos[1];o.abMax=3.5;o.abMaxTele=6.5}
  else if(/zoom/i.test(c.m)){o.tipo="zoom";o.fmin=38;o.fmax=70;o.abMax=4.5;o.abMaxTele=8}
  else{const caixa=/^Caixa/.test(c.t);o.fmin=o.fmax=Math.round(caixa?diag:film35?38:diag);o.abMax=caixa?11:sn.tipo==="filme"&&c.l===7?10:abPadrao;o.abMaxTele=o.abMax}}
 o.aprox=aprox;o.abMin=Math.max(minAb,o.abMax*1.4);
 /* instantâneas e caixas: abertura pequena é o normal; abMin não pode ser menor que a máxima */
 const L=lente(o);
 L.nome=(c.fixed?"Lente embutida: ":"")+L.desc;
 L.nomeCurto=L.desc;
 return L}

/* ----- lentes genéricas didáticas (quando o catálogo não tem nada compatível) ----- */
function genericas(sn){
 const crop=sn.crop||1,out=[];
 const mk=(f,ab,mf,ex)=>out.push(lente(Object.assign({tipo:"fixa",fmin:f,fmax:f,abMax:ab,abMin:crop>4?11:crop>2?16:22,minFoco:mf,lamelas:f<=35?7:9,vinheta:.2,nitidez:.93,origem:"generica",nome:"Genérica "+U.fMm(f)+" "+U.fN(ab)},ex||{})));
 const zm=(a,b,ab1,ab2,mf,is)=>out.push(lente({tipo:"zoom",fmin:a,fmax:b,abMax:ab1,abMaxTele:ab2,abMin:crop>4?11:crop>2?16:22,minFoco:mf,lamelas:7,vinheta:.2,nitidez:.9,is:is||0,origem:"generica",nome:"Genérica "+U.fMm(a).replace(" mm","")+"–"+U.fMm(b)+" "+U.fN(ab1)+(ab1===ab2?"":"–"+vir(r1(ab2)))}));
 const nice=x=>x<20?Math.round(x):Math.round(x/ (x<60?1:5))*(x<60?1:5);
 if(crop<0.72){ /* médio formato */
  [[40,4],[50,4],[80,2.8],[110,2.8],[150,4],[250,5.6]].forEach(a=>mk(a[0],a[1],a[0]<100?0.6:1.2))}
 else if(crop<=1.7){
  [[14,2.8,.25],[24,2,.25],[35,1.8,.3],[50,1.4,.45],[85,1.4,.85],[135,2,1],[200,2.8,1.5]].forEach(a=>mk(a[0],a[1],a[2]));
  zm(18,55,3.5,5.6,.25,3);zm(24,70,2.8,2.8,.38,0);zm(70,200,2.8,2.8,1.2,3);zm(100,400,4.5,5.6,1.8,3)}
 else{ /* sensores pequenos: mesmas equivalências, focal real menor */
  [[18,2.8,.25],[24,2,.25],[35,1.8,.3],[50,1.4,.45],[85,1.4,.85],[135,2,1],[200,2.8,1.5]].forEach(a=>{const f=Math.max(3,nice(a[0]/crop*(crop>3?1:1)));mk(f,a[1],Math.max(.1,a[2]/(crop>3?3:1.5)))});
  zm(nice(18/crop),nice(55/crop),3.5,5.6,.25,3);zm(nice(24/crop),nice(70/crop),2.8,2.8,.3,0);zm(nice(70/crop),nice(200/crop),2.8,2.8,.8,3);zm(nice(100/crop),nice(400/crop),4.5,5.6,1.2,3)}
 return out}

/* ----- catálogo (DADOS.lentes) ----- */
const COB={"full frame":43.3,"APS-C":28.4,"APS-H":34.5,"Micro 4/3":21.6,"Four Thirds":21.6,"1 polegada":16,"médio formato 645":70,"médio formato 6x6":79,"médio formato 6x7":90,"médio formato 44x33":55,"meio-quadro":30};
function deCatalogo(c,sn,P){
 const cat=typeof DADOS!=="undefined"&&Array.isArray(DADOS.lentes)?DADOS.lentes:[];
 if(!cat.length)return[];
 const nativos=new Set(c.mts||[]);
 let adNomes=new Set();
 try{const a=typeof adaptable==="function"?adaptable(c):null;if(a)adNomes=new Set(a.map(x=>x[0]))}catch(e){}
 const out=[];
 cat.forEach(L=>{
  if(!L||typeof L!=="object"||typeof L.encaixe!=="string")return;
  const nat=nativos.has(L.encaixe),ad=!nat&&adNomes.has(L.encaixe);
  if(!nat&&!ad)return;
  const fmin=+L.focal_min,fmax=+L.focal_max,ab=+L.ab_max;
  if(!(fmin>0)||!(fmax>=fmin)||!(ab>0))return;
  const abT=+L.ab_max_tele>0?+L.ab_max_tele:ab,abMin=+L.ab_min>0?+L.ab_min:22;
  const car=L.carater&&typeof L.carater==="object"?L.carater:{};
  const vin=typeof car.vinheta_aberta==="number"?clamp((car.vinheta_aberta-1)/4*.75+.05,0,.85):.18;
  const nit=typeof car.nitidez_aberta==="number"?clamp(.6+car.nitidez_aberta*.08,.6,1):.93;
  let is=0;const mIS=String(L.estabilizacao||"").match(/(\d(?:[.,]\d)?)\s*(?:stops?|passos?)/i);if(mIS)is=pf(mIS[1]);
  let travaAb=false,nota="";
  if(ad){const f=FLM[L.encaixe],oficial=(c.mts||[]).some(m=>OFF[L.encaixe+">"+m]);
   if(f&&!f[3]&&!oficial){travaAb=true;nota="Adaptador simples: a abertura fica travada na máxima."}
   else if(oficial)nota="Adaptador oficial: controles mantidos.";else nota="Adaptador simples: abertura pelo anel da lente."}
  let vinheta=vin;
  const cov=COB[L.cobertura]||(FLM[L.encaixe]?FLM[L.encaixe][2]:0);
  if(cov&&sn.diag>cov*1.03)vinheta=clamp(.35+(sn.diag/cov-1)*2,vin,1);
  const kit=Array.isArray(L.kit_com)&&L.kit_com.includes(c.id);
  out.push(lente({id:"cat:"+String(L.id||"").slice(0,60),nome:U.limpa(L.nome,70)||"Lente",tipo:fmax>fmin?"zoom":"fixa",fmin,fmax,abMax:ab,abMaxTele:abT,abMin,minFoco:+L.dist_min_foco_m>0?+L.dist_min_foco_m:.5,
   lamelas:Number.isInteger(L.lamelas)?L.lamelas:7,vinheta,nitidez:nit,is,origem:"catalogo",encaixe:L.encaixe,adaptada:ad,travaAb,nota,kit,marca:U.limpa(L.marca,24)}))});
 return out}

/* ============ perfil da câmera ============ */
const CACHE={};
/* tempo mais rápido típico da categoria e da época (s) */
function tRapido(c,sn){
 const y=c.y,t=c.t,tr=c.tr,l=c.l,mf=c.fm==="Médio formato";
 if(/^Caixa/.test(t))return 1/50;
 if(l===0)return y<=1935?1/250:1/500;
 if(l===1)return mf?1/500:y<=1955?1/500:1/1000;
 if(l===2)return y<1960?1/250:1/500;
 if(l===3){if(mf)return y>=1975&&!/duas lentes|TLR/.test(t)&&!/^Hasselblad/.test(c.b)?1/1000:1/500;
  return y<1980?1/1000:y<1990?1/2000:tr==="P"?1/8000:tr==="E"?1/2000:1/4000}
 if(l===4)return mf?1/4000:(y<=2006||tr==="E")?1/4000:1/8000;
 if(l===5)return mf?1/4000:(y<=2012&&tr!=="P")?1/4000:1/8000;
 if(l===6)return y<=2003?1/1000:tr==="E"?1/1600:y>=2010?1/4000:1/2000;
 return 1/250}
function tLento(modo,c,sn){
 if(modo==="auto")return sn.tipo==="filme"?1/8:1;
 if(modo==="av")return 4;
 if(c.l===6)return c.tr==="E"?4:15;
 return 30}
function isoDigital(c,sn){
 const y=c.y;let max=y<=2003?400:y<=2008?1600:y<=2013?6400:y<=2019?12800:25600;
 const k=sn.crop||1;
 if(k>=2.5)max=Math.min(max,y<=2013?1600:6400);else if(k>=1.8)max=Math.min(max,y<=2013?3200:12800);
 if(k<=1.05){if(y>=2014)max=Math.max(max,25600);if(y>=2020)max=51200;if(y>=2022&&c.tr==="P")max=102400}
 if(k<0.9)max=Math.min(max,12800);
 const src=y<=2005?E.ISOS_PASSO_INTEIRO:E.ISOS;
 const lista=src.filter(v=>v>=100&&v<=max);
 return lista.length?lista:[100]}
function isoDeFilme(c){
 const y=c.y;
 return y<1936?[10,25,50]:y<1960?[25,50,100,200]:y<1980?[25,50,100,200,400,800]:[50,100,200,400,800,1600,3200]}
function isoInstantanea(c){
 const n=(c.n||"")+" "+(c.s||"");
 if(/Instax/i.test(n))return 800;if(/SX-70|OneStep/i.test(n))return 160;if(/Now|i-Type/i.test(n))return 640;if(/Land/i.test(n))return 100;return 400}
const FILME_POSES=sn=>sn.id==="Instantâneo"?8:sn.id==="Médio formato"?(sn.h>=60?10:sn.w/sn.h>1.4?8:12):sn.id==="Outros filmes"?12:12;

function perfil(c){
 if(!c)return null;
 if(CACHE[c.id])return CACHE[c.id];
 const sn=sensorDe(c);if(!sn)return null;
 const t=c.t||"",film=sn.tipo==="filme",inst=c.l===7,caixa=/^Caixa/.test(t);
 const modo=caixa?"fixo":inst?"auto":/^Compacta AF/.test(t)?"auto":/^Compacta (de filme|telem)/.test(t)?(c.y<1960?"manual":"av"):(c.l===6&&c.y<=2001&&c.tr==="E")?"auto":"manual";
 const afSo=/^Compacta AF/.test(t);
 const af=!caixa&&!inst&&(afSo||/\bAF\b/.test(t)||c.l===4||c.l===5||c.l===6);
 const mf=!afSo&&!caixa&&!inst||(inst&&/SX-70|Land/i.test(c.n));
 const focoFixo=caixa?3:(inst&&!mf)?2.5:null;
 const P={id:c.id,c,nome:NOME(c),sn,filme:film,instant:inst,caixa,modo,af,mf,focoFixo,
  tRapido:tRapido(c,sn),tLento:tLento(modo,c,sn),
  isoDig:film?null:isoDigital(c,sn),isoFilm:film?(inst?[isoInstantanea(c)]:isoDeFilme(c)):null,
  poses:film?FILME_POSES(sn):0,
  fixa:!!c.fixed,trocavel:!c.fixed,
  corpoIS:/estabiliza[cç][aã]o no corpo|IBIS/i.test(c.d||"")?3:0,
  ecMax:2};
 P.embutida=c.fixed?lenteEmbutida(c,sn):null;
 CACHE[c.id]=P;return P}
/* lentes disponíveis para esta câmera (embutida: uma só) */
function lentesDe(P){
 if(P.fixa)return[P.embutida];
 const cat=deCatalogo(P.c,P.sn,P);
 const gen=genericas(P.sn);
 gen.forEach((L,i)=>{L.id="gen:"+i});
 return{catalogo:cat,genericas:gen}}
/* lente padrão: a do kit, ou um zoom que cubra a focal "normal"; senão o prime mais próximo */
function lentePadrao(lista,P){
 const normal=50/(P.sn.crop||1);
 const cobre=L=>normal>=L.fmin*.98&&normal<=L.fmax*1.02;
 let L=lista.find(x=>x.kit)||lista.find(x=>x.tipo==="zoom"&&cobre(x)&&x.origem==="catalogo"&&x.abMax<=4);
 if(!L)L=lista.find(x=>x.tipo==="zoom"&&cobre(x));
 if(!L){let b=1e9;lista.forEach(x=>{const d=Math.abs(Math.log(((x.fmin*x.fmax)**.5)/normal));if(d<b){b=d;L=x}})}
 return L||lista[0]}
/* escolhe lente + focal para um enquadramento em focal equivalente (35 mm) */
function lentePara(lista,P,eq,atual){
 const alvo=eq/(P.sn.crop||1);let best=null,bs=1e9;
 lista.forEach(L=>{
  const dentro=alvo>=L.fmin*.97&&alvo<=L.fmax*1.03;
  const foc=clamp(alvo,L.fmin,L.fmax);
  const erro=Math.abs(Math.log(foc/alvo));
  if(erro>.14)return;
  let s=erro*20+(dentro&&L.tipo==="zoom"?0:0)+L.abAt(foc)*.9+(atual&&L.id===atual.id?-1.5:0)+(L.adaptada?1.5:0)+(L.tipo==="zoom"?.3:0);
  if(s<bs){bs=s;best={L,focal:foc}}});
 return best}

/* ============ exposição automática ============ */
const idxT=t=>U.maisPerto(E.TEMPOS,t),idxAb=n=>U.maisPerto(E.AB,n);
/* pref: "prog" (programa), "av" (abertura dada em f), "abertura" (a mais aberta possível), "movimento" (tempo mais curto possível)
   devolve {f,t,iso}; "iso" só muda em automático de ISO (digital) */
function ae(P,L,focal,evCena,iso,opts){
 opts=opts||{};const ec=opts.ec||0,K=()=>Math.pow(2,evCena-ec)*iso/100;
 const crop=P.sn.crop||1,Nopen=L.abAt(focal),Nclose=L.abMin,tF=P.tRapido,tS=P.tLento;
 const snapN=n=>{n=clamp(n,Nopen,Nclose);let b=n,bd=1e9;E.AB.forEach(v=>{if(v<Nopen*.97||v>Nclose*1.03)return;const d=Math.abs(log2(v/n));if(d<bd){bd=d;b=v}});if(Math.abs(log2(Nopen/n))<bd)b=Nopen;return b};
 const snapT=t=>{t=clamp(t,tF,tS);let b=t,bd=1e9;E.TEMPOS.forEach(v=>{if(v<tF*.98||v>tS*1.02)return;const d=Math.abs(log2(v/t));if(d<bd){bd=d;b=v}});return b};
 const solve=iso2=>{
  const k=Math.pow(2,evCena-ec)*iso2/100;let N,t;
  if(opts.pref==="av"){N=snapN(opts.f);t=snapT(N*N/k)}
  else if(opts.pref==="abertura"){N=Nopen;t=N*N/k;if(t<tF){t=tF;N=snapN(Math.sqrt(k*t))}else t=snapT(t);t=snapT(N*N/k)}
  else if(opts.pref==="movimento"){t=tF;N=snapN(Math.sqrt(k*t));t=snapT(N*N/k)}
  else{const tSafe=clamp(1/Math.max(60,focal*crop*1.3),tF,tS);N=snapN(Math.sqrt(k*tSafe));t=snapT(N*N/k);if(t===tF||t===tS)N=snapN(Math.sqrt(k*t));t=snapT(N*N/k)}
  return{f:N,t,iso:iso2}};
 let r=solve(iso);
 if(opts.isoAuto&&P.isoDig){ /* sobe o ISO até o tempo ficar seguro (ou até o limite) */
  const lim=opts.isoMax||P.isoDig[P.isoDig.length-1],tSeg=clamp(1/Math.max(60,focal*crop*1.3),tF,tS);
  for(const v of P.isoDig){if(v<iso||v>lim)continue;r=solve(v);if(r.t<=tSeg*1.05)break}}
 return r}

JG.cam={perfil,lentesDe,lentePadrao,lentePara,lenteEmbutida,parseTexto,ae,abAt,lente,genericas,NOME,tRapido,isoDigital,isoDeFilme,FILME_POSES};
})();
