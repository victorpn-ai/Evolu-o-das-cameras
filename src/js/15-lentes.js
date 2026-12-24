/* ===== Aba Lentes: enciclopédia de lentes (catálogo, guia de escolha, calculadoras e encaixes) =====
   Dados: DADOS.lentes (vem de dados/lentes/*.json) e DADOS.guia_lentes (vem de dados/guia_lentes.json). Formato: docs/LENTES-SCHEMA.md.
   A aba funciona com qualquer quantidade de lentes, inclusive nenhuma (estado vazio gracioso), e com campos null.
   Subabas: Catálogo · Guia de escolha · Calculadoras · Encaixes e adaptadores (a ferramenta antiga: lensR em 03-v2b.js).
   Links diretos: #t=lens · #t=lens&l=<id da lente> · #t=lens&sub=guia|calc|enc. Os filtros do catálogo também vão no link (parâmetros com "l").
   Segurança: todo texto vindo dos dados passa por H()/esc() ou textContent; links só https.
   Reaproveita: preços (06-precos.js), fotos (09-fotos.js), encaixes e adaptadores (02-v2a.js). Estilos: src/css/lentes.css.
   Tudo fica dentro desta função; só window.lnTab, window.lnFor e window.LN (para testes) ficam à mostra. */
(function(){
"use strict";
const RM=matchMedia("(prefers-reduced-motion: reduce)");
const qs=(s,r)=>(r||document).querySelector(s),qa=(s,r)=>[...(r||document).querySelectorAll(s)];
const H=s=>s==null?"":esc(s);
const isN=v=>typeof v==="number"&&isFinite(v);
const nn=v=>isN(v)?v:null;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const nf=(n,d)=>isN(n)?n.toLocaleString("pt-BR",{minimumFractionDigits:d||0,maximumFractionDigits:d||0}):"—";   /* casas fixas */
const nx=(n,m)=>isN(n)?n.toLocaleString("pt-BR",{maximumFractionDigits:m==null?1:m}):"—";                        /* sem zeros à direita */
const plr=(n,a,b)=>n+" "+(n===1?a:b);
const httpsOk=u=>typeof u==="string"&&/^https:\/\/[^\s"'<>]+$/.test(u);
const lnk=(u,t)=>httpsOk(u)?`<a href="${H(u)}" target="_blank" rel="noopener noreferrer">${H(t)}</a>`:H(t);
const ico=(k,c)=>typeof window.__icon==="function"?window.__icon(k,c):"";
const hashStr=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)};

/* ---------- 1. tabelas fixas ---------- */
const USO={retrato:"Retrato",paisagem:"Paisagem",rua:"Rua",esporte:"Esporte","vida-selvagem":"Vida selvagem",casamento:"Casamento",viagem:"Viagem",arquitetura:"Arquitetura",macro:"Macro",astrofotografia:"Astrofotografia",video:"Vídeo",produto:"Produto","baixa-luz":"Baixa luz","uso-geral":"Uso geral",documental:"Documental"};
const ESP={macro:"Macro","olho-de-peixe":"Olho de peixe","tilt-shift":"Tilt-shift",panqueca:"Panqueca",catadioptrica:"Catadióptrica","soft-focus":"Soft focus"};
const FOCOL={manual:"Manual","motor no corpo":"Motor no corpo (foco automático)","motor na lente":"Motor na lente (foco automático)"};
/* categorias de distância focal: uma lente pertence à categoria que o seu intervalo (focal_min a focal_max) atravessa */
const CATF=[{n:"Ultra-grande-angular",r:"menos de 20 mm",lo:0,hi:20},{n:"Grande-angular",r:"20–35 mm",lo:20,hi:35},{n:"Normal",r:"35–70 mm",lo:35,hi:70},{n:"Tele",r:"70–200 mm",lo:70,hi:200},{n:"Super-tele",r:"mais de 200 mm",lo:200,hi:1e9}];
const catPt=f=>f<20?0:f<=35?1:f<=70?2:f<=200?3:4;
function catsOf(a,b){if(!isN(a)||!isN(b))return[];if(a===b)return[catPt(a)];const o=[];CATF.forEach((c,i)=>{if(Math.min(b,c.hi)>Math.max(a,c.lo))o.push(i)});return o.length?o:[catPt(Math.sqrt(a*b))]}
const ABS=[1.4,1.8,2.8,4];
/* cobertura: círculo de imagem (diagonal, mm) para o qual a lente foi projetada */
const COB={"full frame":{n:"Full frame",c:43.3},"APS-C":{n:"APS-C",c:28.4},"APS-H":{n:"APS-H",c:34.5},"Micro 4/3":{n:"Micro 4/3",c:21.6},"Four Thirds":{n:"Four Thirds",c:21.6},"1 polegada":{n:"1 polegada",c:15.9},"médio formato 645":{n:"Médio formato 645",c:69.7},"médio formato 6x6":{n:"Médio formato 6×6",c:79.2},"médio formato 6x7":{n:"Médio formato 6×7",c:89.6},"médio formato 44x33":{n:"Médio formato 44×33",c:54.8},"meio-quadro":{n:"Meio-quadro 18×24",c:30}};
const cobN=c=>(COB[c]||{}).n||(c==null?"—":String(c));
/* sensores de reserva (usados se dados/guia_lentes.json não trouxer "sensores") */
const SENS_FB=[{id:"ff",nome:"Full frame",w:36,h:24,crop:1},{id:"apsh",nome:"APS-H Canon",w:28.7,h:19,crop:1.3},{id:"apsc",nome:"APS-C (Nikon, Sony, Fujifilm, Pentax)",w:23.5,h:15.6,crop:1.5},{id:"apsc-canon",nome:"APS-C Canon",w:22.3,h:14.9,crop:1.6},{id:"m43",nome:"Micro 4/3",w:17.3,h:13,crop:2},{id:"1pol",nome:"1 polegada",w:13.2,h:8.8,crop:2.7},{id:"mf44",nome:"Médio formato 44×33",w:43.8,h:32.9,crop:.79},{id:"mf645",nome:"Médio formato 6×4,5",w:56,h:41.5,crop:.62},{id:"mf66",nome:"Médio formato 6×6",w:56,h:56,crop:.55},{id:"mf67",nome:"Médio formato 6×7",w:70,h:56,crop:.48}];
const SB={};SENS_FB.forEach(s=>SB[s.id]=s);
/* cores de marcas que não existem no mapa (BR) */
const BCOL={Tamron:"#0e7490",Tokina:"#b45309",Samyang:"#4338ca",Rokinon:"#4338ca","Voigtländer":"#0f766e",Zeiss:"#1d4ed8",Helios:"#b91c1c",Laowa:"#7c3aed",Meyer:"#92400e",Sigma:"#475569",Vivitar:"#0369a1",Tamrac:"#0e7490"};
const PAL=["#0e7490","#b45309","#4338ca","#0f766e","#7c3aed","#be185d","#15803d","#a16207"];
const brandCol=m=>(typeof BR!=="undefined"&&BR[m])||BCOL[m]||PAL[hashStr(m)%PAL.length];

/* ---------- 2. cálculos puros (sem DOM; testados em ferramentas/testar_lentes.js) ---------- */
const FF_D=Math.hypot(36,24);
const fovDeg=(dim,f)=>2*Math.atan(dim/(2*f))*180/Math.PI;                       /* ângulo de visão (graus) para uma dimensão do sensor */
const fovOf=(s,f)=>({h:fovDeg(s.w,f),v:fovDeg(s.h,f),d:fovDeg(Math.hypot(s.w,s.h),f)});
const cropOf=s=>isN(s.crop)&&s.crop>0?s.crop:FF_D/Math.hypot(s.w,s.h);          /* fator de corte */
const equivOf=(s,f,N)=>{const c=cropOf(s);return{crop:c,f35:f*c,n35:N*c}};
const cocOf=s=>Math.hypot(s.w,s.h)/1500;                                          /* círculo de confusão (mm): diagonal ÷ 1500 */
const hyperOf=(s,f,N)=>f*f/(N*cocOf(s))+f;                                       /* hiperfocal (mm) */
function dofOf(s,f,N,dm){                                                          /* dm: distância de foco em metros; resultados em metros */
 const c=cocOf(s),Hh=hyperOf(s,f,N),d=dm*1000,near=d*(Hh-f)/(Hh+d-2*f),inf=d>=Hh,far=inf?Infinity:d*(Hh-f)/(Hh-d);
 return{coc:c,hyper:Hh/1000,near:near/1000,far:inf?Infinity:far/1000,total:inf?Infinity:(far-near)/1000,inf}}
const safeShutter=(fEq,stops,hi)=>Math.pow(2,stops)/(fEq*(hi?2:1));                /* regra 1/focal equivalente (×2 em sensores de alta resolução), mais os stops da estabilização */
/* números digitados em pt-BR: "1,8" e "1.8" valem 1,8; "1.200,5" vale 1200,5; o resto é inválido */
function parseNum(v){if(typeof v==="number")return isFinite(v)?v:NaN;let s=String(v==null?"":v).trim().replace(/\s+/g,"");if(!s)return NaN;
 if(s.includes(",")&&s.includes("."))s=s.replace(/\./g,"");s=s.replace(",",".");return/^\d+(\.\d+)?$/.test(s)?parseFloat(s):NaN}
const SPD=[1,1.25,1.6,2,2.5,3,4,5,6,8,10,13,15,20,25,30,40,50,60,80,100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000];
const SPL=[1,1.3,1.6,2,2.5,3,4,5,6,8,10,13,15,20,25,30];
function fmtShutter(t){if(!(t>0))return"—";if(t>=.4){const v=t>=10?Math.round(t):Math.round(t*10)/10;return nx(v,1)+" s"}return"1/"+nf(Math.round(1/t))+" s"}
function stdShutter(t){                                                            /* a velocidade padrão da câmera igual ou mais rápida que t */
 if(!(t>0))return"—";if(t>=1){let b=SPL[0];SPL.forEach(x=>{if(x<=t+1e-9)b=x});return nx(b,1)+" s"}
 const d=SPD.find(x=>x>=1/t-1e-9)||SPD[SPD.length-1];return d<2?nx(1/d,1)+" s":"1/"+d+" s"}

/* ---------- 3. sensores das câmeras do site, encaixes e adaptadores ---------- */
const SMALL={"1,5″":[18.7,14],"2/3″":[8.8,6.6],"1/1,7″":[7.6,5.7],"1/1,8″":[7.2,5.3],"1/2,3″":[6.17,4.55],"≤1/2,7″":[5.4,4]};
const MFD={"4.5":41.5,"6":56,"7":69.5,"9":84};
function mkS(w,h,nome,ap){const a=Math.max(w,h),b=Math.min(w,h);return{id:"x",w:a,h:b,crop:FF_D/Math.hypot(a,b),nome,ap:!!ap}}
/* tamanho do sensor (ou do quadro do filme) de uma câmera do site; null quando não dá para saber */
function camSensor(c){
 if(!c)return null;const s=String(c.s||""),f=c.fm;
 const m=s.match(/(\d{1,3}(?:[.,]\d+)?)\s*[×x]\s*(\d{1,3}(?:[.,]\d+)?)\s*mm/);
 if(m){const w=parseNum(m[1]),h=parseNum(m[2]);if(w>3&&h>3)return mkS(w,h,f,true)}
 if(f=="Full frame"||f=="35mm")return SB.ff;if(f=="APS-H")return SB.apsh;if(f=="APS-C")return c.b=="Canon"?SB["apsc-canon"]:SB.apsc;
 if(f=="Micro 4/3")return SB.m43;if(f=="1″")return SB["1pol"];if(SMALL[f])return mkS(SMALL[f][0],SMALL[f][1],f,true);
 if(f=="Médio formato"){const q=s.match(/(\d(?:[.,]\d)?)\s*[×x]\s*(\d(?:[.,]\d)?)/);
  if(q){const d=x=>{const k=String(x).replace(",",".");return MFD[k]||parseFloat(k)*9.3};return mkS(d(q[1]),d(q[2]),f,true)}return SB.mf44}
 return null}
const sensTxt=s=>s?(s.nome||"Sensor")+" · "+nx(s.w,1)+"×"+nx(s.h,1)+" mm":"";
/* sensores oferecidos nas ferramentas: os do guia (dados/guia_lentes.json) ou a tabela de reserva */
function sensors(){const g=((DADOS.guia_lentes||{}).sensores);const ok=Array.isArray(g)?g.filter(s=>s&&typeof s.id==="string"&&isN(s.w)&&isN(s.h)&&s.w>0&&s.h>0):[];return ok.length?ok:SENS_FB}
const camName=c=>c?(c.n||c.id):"";

/* serve na câmera? Reaproveita verdict()/OFF/FLM do site (02-v2a.js) e confere o círculo de imagem da lente com o sensor da câmera */
const FK={nativo:{r:0,t:"Serve direto",c:"ok"},adaptador:{r:1,t:"Com adaptador",c:"ok"},"nativo-parcial":{r:2,t:"Serve, com recorte",c:"mid"},"adaptador-parcial":{r:3,t:"Com adaptador e recorte",c:"mid"},"?":{r:4,t:"Sem dados para avaliar",c:"mid"},nao:{r:5,t:"Não serve",c:"no"}};
const FC=new Map();
function fitOf(l,c){const key=l.id+"|"+c.id;let r=FC.get(key);if(!r){r=fitCalc(l,c);FC.set(key,r)}return r}
function fitCalc(l,c){
 const mk=(k,L,ad)=>({k,r:FK[k].r,t:FK[k].t,c:FK[k].c,l:L.filter(Boolean),ad:ad||null});
 if(!c||!Array.isArray(c.mts))return mk("?",["Câmera sem dados de encaixe."]);
 if(c.fixed)return mk("nao",["Esta câmera tem a lente embutida e não aceita outras objetivas."]);
 const m=l.encaixe,cir=(COB[l.cobertura]||{}).c,sen=camSensor(c),dg=sen?Math.hypot(sen.w,sen.h):0,cov=cir&&dg?cir>=dg*.97:null;
 const nota=l.notas_adaptacao?"Nota do catálogo: "+l.notas_adaptacao:null;
 const covL=cov===false?`A lente foi calculada para um círculo de imagem de cerca de ${nx(cir,1)} mm e o sensor desta câmera tem ${nx(dg,1)} mm de diagonal: haverá cantos escuros ou a imagem será recortada.`:null;
 const nat=c.mts.includes(m)||(m=="Canon RF-S"&&c.mts.includes("Canon RF"));
 if(nat){
  if(cov===false)return mk("nativo-parcial",[ "A lente entra direto, sem adaptador.",m=="Canon RF-S"?"Em câmeras full frame RF a imagem é recortada automaticamente (modo APS-C).":covL,nota]);
  return mk("nativo",["Mesmo encaixe da câmera: entra direto, sem adaptador.",nota])}
 if(c.mts.some(x=>FLFD(m,x)))return mk("nativo",[FLFDT]);
 if(m=="Canon EF-S"&&c.mts.includes("Canon EF"))return mk("nao",["Lentes EF-S só entram em câmeras APS-C da Canon: a parte traseira delas bate no espelho das câmeras full frame EF."]);
 if(!FLM[m])return mk("?",["O encaixe "+m+" não está na tabela de flanges do site."]);
 const vs=c.mts.filter(x=>FLM[x]).map(x=>({x,v:verdict(m,x)})).sort((a,b)=>"ok mid no".indexOf(a.v.k)-"ok mid no".indexOf(b.v.k));
 if(!vs.length)return mk("?",["O encaixe desta câmera não está na tabela de flanges do site."]);
 const {x,v}=vs[0],ls=v.l.filter(t=>!/^A lente foi pensada para sensores menores/.test(t));
 if(v.k=="no")return mk("nao",[v.t+" ("+m+" → "+x+").",...ls,nota]);
 const par=cov===false||(cov===null&&v.k=="mid");
 return mk(par?"adaptador-parcial":"adaptador",[v.t+" ("+m+" → "+x+").",...ls,covL,nota],OFF[m+">"+x]?"oficial":"simples")}
const myCams=()=>[...MY].map(id=>B[id]).filter(Boolean);
const mySig=()=>[...MY].sort().join(",");
function mineFit(l){const d=l.$,sg=mySig();if(d.mfs!==sg){d.mfs=sg;d.mf=myCams().map(c=>({c,f:fitOf(l,c)})).sort((a,b)=>a.f.r-b.f.r)}return d.mf}
function servesMine(l){const a=mineFit(l);return a.length&&a[0].f.r<=3?a[0]:null}
const fitBadge=(f,c)=>f.k=="nativo"?"Serve direto na "+camName(c):f.k=="adaptador"?"Com adaptador na "+camName(c):f.k=="nativo-parcial"?"Serve na "+camName(c)+", com recorte":"Com adaptador na "+camName(c)+", com recorte";

/* ---------- 4. dados: preparo de cada lente ---------- */
const qNorm=s=>String(s==null?"":s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
let L=[],LI={};
function prepOne(l){
 const f0=nn(l.focal_min),f1=nn(l.focal_max),fo=f0!=null?f0:f1,fx=f1!=null?f1:f0,ab=nn(l.ab_max),abT=nn(l.ab_max_tele),esp=l.especial||null;
 const usos=Array.isArray(l.uso)?l.uso.filter(x=>typeof x==="string"):[];
 const kind=esp=="macro"?"macro":esp=="olho-de-peixe"?"fisheye":esp=="tilt-shift"?"ts":esp=="panqueca"?"pancake":esp=="catadioptrica"?"mirror":l.tipo=="zoom"?"zoom":(fx!=null&&fx>=135?"tele":"prime");
 l.$={f0:fo,f1:fx,gm:fo!=null?Math.sqrt(fo*fx):null,cats:catsOf(fo,fx),pc:fo!=null?catPt(Math.sqrt(fo*fx)):-1,ab,abT:abT!=null?abT:ab,auto:l.foco!=null&&l.foco!=="manual",est:!!(l.estabilizacao&&String(l.estabilizacao).trim()),usos,kind,col:brandCol(l.marca||""),ano:nn(l.ano),
  txt:qNorm([l.nome,l.marca,l.encaixe,usos.map(u=>USO[u]||u).join(" "),ESP[esp]||"",l.motor,l.tipo=="zoom"?"zoom":"fixa prime",l.ano,cobN(l.cobertura)].filter(x=>x!=null).join(" "))};
 return l}
function setData(arr){FC.clear();const seen=new Set();L=(Array.isArray(arr)?arr:[]).filter(l=>l&&typeof l==="object"&&typeof l.id==="string"&&l.id&&!seen.has(l.id)&&seen.add(l.id)).map(prepOne);LI={};L.forEach(l=>LI[l.id]=l)}
const lnome=l=>l.nome||l.id;
const apN=n=>String(n);
const focTxt=l=>{const d=l.$;return d.f0==null?"—":d.f0===d.f1?nx(d.f0,1):nx(d.f0,1)+"–"+nx(d.f1,1)};
const apTxt=l=>{const d=l.$;return d.ab==null?"—":(d.abT!=null&&d.abT!==d.ab?"f/"+apN(d.ab)+"–"+apN(d.abT):"f/"+apN(d.ab))};

/* ---------- 5. preços de lentes (usado). Reaproveita rndP/pfmt/pbadge/psrc/toBRL de 06-precos.js ---------- */
/* Faixa em dólar (preco.usd) × câmbio × fator geral do grupo (digital/automática ou filme/manual). Para lentes não há calibração própria. */
function priorOf(){
 const P=(PD.fatores||{}).prior;if(P&&P.dig&&P.fil)return P;
 const fx=PD.fatores||{},avg=(ss,k)=>{const v=ss.map(s=>(fx[s]||{})[k]).filter(isN);return v.length?v.reduce((a,b)=>a+b,0)/v.length:1};
 const o=ss=>({br:avg(ss,"br"),jp:avg(ss,"jp"),us:avg(ss,"us")});return{dig:o(["dslr1","dslr2","mir1","mir2"]),fil:o(["slr","cl","tele","leica"])}}
function priceOf(l,k){
 const p=l.preco;if(!p||typeof p!=="object")return null;
 const v=(Array.isArray(p.vistos)?p.vistos:[]).filter(x=>x&&x.m===k&&isN(x.min)&&isN(x.max));
 if(v.length)return{lo:Math.min(...v.map(x=>x.min)),hi:Math.max(...v.map(x=>x.max)),conf:"v",a:v.map(x=>({fonte:x.fonte||"fonte",url:x.url,data:x.data||"",obs:x.obs||""}))};
 const u=p.usd;if(!Array.isArray(u)||u.length<2||!isN(u[0])||!isN(u[1]))return null;
 const g=l.foco==="manual"?"fil":"dig",P=priorOf()[g]||{},f=isN(P[k])?P[k]:1;
 return{lo:rndP(u[0]*FXL[k]*f,k),hi:rndP(u[1]*FXL[k]*f,k),conf:"e",f,g,usd:u}}
const priceTxt=(r,k)=>!r?"—":r.lo===r.hi?pfmt(r.lo,k):pfmt(r.lo,k)+" a "+Math.round(r.hi).toLocaleString("pt-BR");
const priceMid=(l,k)=>{const r=priceOf(l,k);return r?(r.lo+r.hi)/2:null};
const BANDS={br:[500,1500,4000],jp:[15000,45000,120000],us:[100,300,800]};
const bandOf=(l,k)=>{const m=priceMid(l,k);if(m==null)return-1;const b=BANDS[k];return m<b[0]?0:m<b[1]?1:m<b[2]?2:3};
const bandTxt=(k,i)=>{const b=BANDS[k],f=n=>pfmt(n,k);return i==0?"até "+f(b[0]):i==3?"acima de "+f(b[2]):f(b[i-1])+" a "+f(b[i])};
const decOf=y=>y==null?null:y<1960?1950:Math.floor(y/10)*10;
const decLab=d=>d==1950?"Antes de 1960":d+"s";

/* ---------- 6. ilustração em SVG (desenhada por código: serve de imagem padrão) e foto da Wikipédia por cima ---------- */
const r1=n=>Math.round(n*10)/10;
const ribs=(xa,xz,y1,y2,st)=>{let s="";for(let x=xa;x<xz-.5;x+=st)s+="M"+r1(x)+" "+r1(y1)+"V"+r1(y2);return s};
function artSvg(l,lab){
 const d=l.$,k=d.kind,f=d.f1||50,fil=nn(l.filtro_mm),cy=56,mr=7;
 const dflt={tele:77,zoom:67,ts:72,macro:58,mirror:100,fisheye:80,pancake:46,prime:55}[k];
 let rf=clamp(10+(fil!=null?fil:dflt)*.36,14,38),rm=clamp(rf*.62,10,17),len,hood=0,ext=0;
 if(k=="pancake"){len=17;rf=clamp(rf*.85,14,24);rm=rf}
 else if(k=="prime")len=clamp(30+Math.log2(Math.max(f,8)/10)*9,32,80);
 else if(k=="tele"){len=clamp(40+Math.log2(Math.max(f,100)/100)*20,58,108);hood=clamp(len*.2,13,22)}
 else if(k=="zoom"){len=clamp(40+Math.log2(Math.max(f,30)/10)*10,54,102);ext=len*.16;if(f>=180)hood=clamp(len*.17,11,18)}
 else if(k=="macro")len=60;else if(k=="ts"){len=54;rf=clamp(rf,28,38)}else if(k=="mirror"){len=42;rf=clamp(rf,30,40)}else{len=32;rf=clamp(rf,26,38)}
 const ell=k=="fisheye"?rf*.5:clamp(rf*.2,4,9),W=mr+len+hood+ell,x0=r1((200-W)/2),xb=x0+mr,xe=xb+len,z1=k=="pancake"?0:len*.2,z2=k=="pancake"?0:len*.16,xt=xb+z1+z2,xr=xe-ext;
 const sg=[];
 if(k=="tele"&&len>70){const cx=xb+len*.42,cw=len*.16;sg.push(`<rect class="lz-m" x="${r1(cx)}" y="${r1(cy-rf-2.5)}" width="${r1(cw)}" height="${r1(rf*2+5)}" rx="2"/><path class="lz-m" d="M${r1(cx+cw*.15)} ${r1(cy+rf+2.5)}h${r1(cw*.7)}l3 7h${r1(-cw*.7-6)}z"/>`)}
 if(hood){sg.push(`<path class="lz-b" d="M${r1(xe-2)} ${r1(cy-rf*.97)}L${r1(xe+hood)} ${r1(cy-rf*1.14)}V${r1(cy+rf*1.14)}L${r1(xe-2)} ${r1(cy+rf*.97)}z"/>`)}
 sg.push(`<path class="lz-b" d="M${r1(xb)} ${r1(cy-rm)}H${r1(xb+z1)}L${r1(xt)} ${r1(cy-rf)}H${r1(xr)}V${r1(cy+rf)}H${r1(xt)}L${r1(xb+z1)} ${r1(cy+rm)}H${r1(xb)}z"/>`);
 if(ext)sg.push(`<rect class="lz-b" x="${r1(xr)}" y="${r1(cy-rf*.88)}" width="${r1(ext)}" height="${r1(rf*1.76)}"/>`);
 sg.push(`<path class="lz-n lz-s" d="M${r1(xb)} ${r1(cy-rm)}H${r1(xb+z1)}L${r1(xt)} ${r1(cy-rf)}H${r1(xe)}V${r1(cy+rf)}H${r1(xt)}L${r1(xb+z1)} ${r1(cy+rm)}H${r1(xb)}z"/>`);
 /* anéis de foco e de zoom (listras) */
 const ra=xt+(xr-xt)*.12,rz=xr-(xr-xt)*.12,ry=rf*.8;
 if(k=="zoom"){const mid=ra+(rz-ra)*.55;sg.push(`<path class="lz-r" d="${ribs(ra+2,mid-2,cy-ry,cy+ry,2.6)}${ribs(mid+3,rz-1,cy-ry*.92,cy+ry*.92,1.9)}M${r1(mid)} ${r1(cy-rf)}V${r1(cy+rf)}"/>`)}
 else if(k!="pancake")sg.push(`<path class="lz-r" d="${ribs(ra+len*.1,rz-len*.04,cy-ry,cy+ry,2.2)}"/>`);
 else sg.push(`<path class="lz-r" d="${ribs(xb+3,xe-3,cy-rf*.7,cy+rf*.7,2)}"/>`);
 if(k=="macro")sg.push(`<rect class="lz-w" x="${r1(xt+len*.1)}" y="${r1(cy-rf*.22)}" width="${r1(len*.24)}" height="${r1(rf*.44)}" rx="1.5"/><path class="lz-r" d="${ribs(xt+len*.13,xt+len*.34,cy-rf*.12,cy+rf*.12,3)}"/>`);
 if(k=="ts")sg.push(`<rect class="lz-m" x="${r1(xb+len*.4)}" y="${r1(cy-rf-6)}" width="12" height="7" rx="2"/><rect class="lz-m" x="${r1(xb+len*.4)}" y="${r1(cy+rf-1)}" width="12" height="7" rx="2"/>`);
 /* encaixe (baioneta) com marca da fabricante */
 sg.push(`<rect class="lz-m" x="${r1(x0)}" y="${r1(cy-rm*.92)}" width="${mr}" height="${r1(rm*1.84)}" rx="1.5"/><circle class="lz-c" cx="${r1(x0+mr*.5)}" cy="${r1(cy-rm*.92+2.2)}" r="1.5"/>`);
 /* aro frontal na cor da marca e vidro da frente */
 if(k!="fisheye")sg.push(`<rect class="lz-c" x="${r1(xe-4)}" y="${r1(cy-rf)}" width="4" height="${r1(rf*2)}"/>`);
 const gx=xe+(hood?hood:0),gy=hood?rf*1.14:rf;
 if(hood)sg.push(`<ellipse class="lz-b" cx="${r1(gx)}" cy="${cy}" rx="${r1(ell*1.1)}" ry="${r1(gy)}"/>`);
 sg.push(`<ellipse class="lz-g" cx="${r1(gx)}" cy="${cy}" rx="${r1(hood?ell*.85:ell)}" ry="${r1(hood?rf*.9:gy)}"/>`);
 if(k=="mirror")sg.push(`<ellipse class="lz-b" cx="${r1(gx)}" cy="${cy}" rx="${r1(ell*.5)}" ry="${r1(rf*.36)}"/>`);
 else sg.push(`<ellipse class="lz-g2" cx="${r1(gx-ell*.15)}" cy="${cy}" rx="${r1(ell*.5)}" ry="${r1((hood?rf*.9:rf)*.62)}"/><ellipse class="lz-h" cx="${r1(gx-ell*.3)}" cy="${r1(cy-rf*.3)}" rx="${r1(ell*.22)}" ry="${r1(rf*.16)}"/>`);
 const t=lab?` role="img" aria-label="${H(lab)}"`:` aria-hidden="true"`;
 return`<svg class="ln-svg" viewBox="0 0 200 112" style="--bc:${H(d.col)}" focusable="false"${t}><g transform="translate(100 56) scale(1.18) translate(-100 -56)">${sg.join("")}</g></svg>`}

/* foto da Wikipédia (título em "wiki"); vem pela mesma API e pelo mesmo cache de 09-fotos.js. Sem rede, fica a ilustração. */
const WQ=[];let wBusy=0;
function wPump(){while(wBusy<2&&WQ.length){const j=WQ.shift();wBusy++;wLoad(j.t).then(j.r,()=>j.r(undefined)).then(()=>{wBusy--;wPump()})}}
const wikiPhoto=t=>new Promise(r=>{WQ.push({t,r});wPump()});
async function wLoad(t){const key="ln:"+t,c=phGet(key);if(c!==undefined)return c.length&&phOk(c[0])?c[0]:null;
 const j=await phJ("https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail&pithumbsize=720&redirects=1&format=json&origin=*&titles="+encodeURIComponent(t));
 if(!j)return undefined;                                  /* sem rede ou erro: não grava, tenta de novo mais tarde */
 const p=phPages(j).find(p=>p.thumbnail&&phOk(p.thumbnail.source));phSet(key,p?[p.thumbnail.source]:[]);return p?p.thumbnail.source:null}
function lnPhoto(box,l){
 if(!box||typeof l.wiki!=="string"||!l.wiki)return;
 wikiPhoto(l.wiki).then(u=>{if(!u||!box.isConnected||box.querySelector("img"))return;const im=new Image();im.alt="";im.decoding="async";
  im.onload=()=>{if(box.isConnected&&!box.querySelector("img")){box.appendChild(im);box.classList.add("ph")}};im.onerror=()=>{};im.referrerPolicy="no-referrer";im.src=u})}
let IOA=null;
function watchArt(box,l){
 if(!l.wiki)return;if(!("IntersectionObserver" in window)){lnPhoto(box,l);return}
 IOA=IOA||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){IOA.unobserve(e.target);const x=LI[e.target.dataset.lid];if(x)lnPhoto(e.target,x)}}),{rootMargin:"240px"});
 box.dataset.lid=l.id;IOA.observe(box)}

/* ---------- 7. estado, filtros, ordenação e link ---------- */
const SUBS=["cat","guia","calc","enc"],SUBN={cat:["Catálogo","Catálogo"],guia:["Guia de escolha","Guia"],calc:["Calculadoras","Cálculos"],enc:["Encaixes e adaptadores","Encaixes"]};
const RENDER={},HOOK={};                 /* cada módulo registra o desenho do seu painel em RENDER; HOOK.open abre a ficha da lente */
const defSub=()=>L.length?"cat":"enc";
const PAGE=48;
const F0=()=>({q:"",enc:[],marca:[],tipo:"",cat:[],ab:0,uso:[],cob:[],est:0,foco:"",preco:-1,ano:[],min:0,cam:"",cad:0});
const ST={sub:null,f:F0(),ord:"focal",dir:1,mk:"br",l:null,n:PAGE,cnt:0};
const ORD={focal:"Focal (mm)",ab:"Abertura máxima",preco:"Preço",ano:"Ano de lançamento",peso:"Peso",nome:"Nome"};
const FD={
 enc:{t:"Encaixe",m:1,val:l=>[l.encaixe],lab:v=>v},
 marca:{t:"Marca",m:1,val:l=>[l.marca],lab:v=>v},
 tipo:{t:"Tipo",val:l=>[l.tipo],lab:v=>v=="zoom"?"Zoom":v=="fixa"?"Fixa":v},
 cat:{t:"Distância focal",m:1,num:1,val:l=>l.$.cats,lab:v=>CATF[v].n+" · "+CATF[v].r},
 ab:{t:"Abertura máxima",num:1,val:l=>l.$.ab==null?[]:ABS.filter(a=>l.$.ab<=a+1e-9),lab:v=>"f/"+v+" ou mais aberta"},
 uso:{t:"Uso",m:1,val:l=>l.$.usos,lab:v=>USO[v]||v},
 cob:{t:"Cobertura do sensor",m:1,val:l=>[l.cobertura],lab:cobN},
 est:{t:"Estabilização",num:1,val:l=>l.$.est?[1]:[],lab:()=>"Com estabilização"},
 foco:{t:"Foco",val:l=>l.foco==null?[]:[l.foco==="manual"?"manual":"auto"],lab:v=>v=="manual"?"Manual":"Automático"},
 preco:{t:"Preço de usada",num:1,val:l=>{const b=bandOf(l,ST.mk);return b<0?[]:[b]},lab:v=>bandTxt(ST.mk,v)},
 ano:{t:"Ano de lançamento",m:1,num:1,val:l=>l.$.ano==null?[]:[decOf(l.$.ano)],lab:decLab}};
const FKS=Object.keys(FD),FOPEN=new Set(["enc","cat","ab","tipo"]);
const OFFV=k=>k==="preco"?-1:(k==="tipo"||k==="foco")?"":0;
const facetOn=(k,f)=>FD[k].m?f[k].length>0:k==="preco"?f[k]>=0:!!f[k];
let FOPT={};
function buildOpts(){
 const cnt=fn=>{const m=new Map();L.forEach(l=>fn(l).forEach(v=>m.set(v,(m.get(v)||0)+1)));return m};
 const byCnt=m=>[...m.entries()].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0]),"pt-BR")).map(x=>x[0]);
 const extra=(known,all)=>[...new Set(all)].filter(x=>x!=null&&!known.includes(x));
 const uk=Object.keys(USO).filter(u=>L.some(l=>l.$.usos.includes(u))),ck=Object.keys(COB).filter(c=>L.some(l=>l.cobertura===c));
 FOPT={enc:byCnt(cnt(FD.enc.val)),marca:byCnt(cnt(FD.marca.val)),tipo:["fixa","zoom"].filter(v=>L.some(l=>l.tipo===v)),cat:[0,1,2,3,4].filter(i=>L.some(l=>l.$.cats.includes(i))),ab:ABS,
  uso:uk.concat(extra(Object.keys(USO),L.flatMap(l=>l.$.usos))),cob:ck.concat(extra(Object.keys(COB),L.map(l=>l.cobertura))),est:L.some(l=>l.$.est)?[1]:[],foco:["manual","auto"].filter(v=>L.some(l=>l.foco!=null&&(v=="manual")===(l.foco==="manual"))),
  preco:[0,1,2,3],ano:[...new Set(L.map(l=>decOf(l.$.ano)).filter(x=>x!=null))].sort((a,b)=>a-b)};
 FKS.forEach(k=>{if(!FOPT[k])FOPT[k]=[]});FOPT.enc=FOPT.enc.filter(x=>x!=null);FOPT.marca=FOPT.marca.filter(x=>x!=null)}
function pass(l,f,skip){
 const d=l.$;
 if(skip!=="q"&&f.q){for(const w of qNorm(f.q).split(/\s+/)){if(w&&!d.txt.includes(w))return false}}
 for(const k of FKS){if(k===skip||!facetOn(k,f))continue;const vs=FD[k].val(l),v=f[k];if(FD[k].m?!vs.some(x=>v.includes(x)):!vs.includes(v))return false}
 if(skip!=="min"&&f.min&&!servesMine(l))return false;
 if(f.cam&&f.cad){const c=B[f.cam];if(c&&fitOf(l,c).r>3)return false}
 return true}
function sortKey(l,o){const d=l.$;return o==="focal"?d.f0:o==="ab"?d.ab:o==="preco"?priceMid(l,ST.mk):o==="ano"?d.ano:o==="peso"?nn(l.peso_g):null}
function sorted(a){
 const o=ST.ord,dir=ST.dir,nm=(x,y)=>lnome(x).localeCompare(lnome(y),"pt-BR",{numeric:true});
 if(o==="nome")return a.slice().sort((x,y)=>dir*nm(x,y));
 return a.map(l=>[l,sortKey(l,o)]).sort((p,q)=>{const x=p[1],y=q[1];if(x==null&&y==null)return nm(p[0],q[0]);if(x==null)return 1;if(y==null)return-1;return(x-y)*dir||(p[0].$.f1-q[0].$.f1)||nm(p[0],q[0])}).map(p=>p[0])}

/* link: #t=lens&sub=…&l=<id>&lq=…&lenc=… (nomes com "l" não colidem com os parâmetros do mapa) */
function lnQuery(){
 const q=new URLSearchParams(),f=ST.f;
 if(ST.sub&&ST.sub!==defSub())q.set("sub",ST.sub);
 if(ST.sub==="cat"){
  if(f.q)q.set("lq",f.q);if(f.enc.length)q.set("lenc",f.enc.join("|"));if(f.marca.length)q.set("lmarca",f.marca.join("|"));if(f.tipo)q.set("ltipo",f.tipo);if(f.cat.length)q.set("lcat",f.cat.join(","));
  if(f.ab)q.set("lab",f.ab);if(f.uso.length)q.set("luso",f.uso.join(","));if(f.cob.length)q.set("lcob",f.cob.join("|"));if(f.est)q.set("lest","1");if(f.foco)q.set("lfoco",f.foco);
  if(f.preco>=0)q.set("lpreco",f.preco);if(f.ano.length)q.set("lano",f.ano.join(","));if(f.min)q.set("lmin","1");if(f.cam)q.set("lcam",f.cam);if(f.cad)q.set("lcad","1");
  if(ST.ord!=="focal")q.set("lord",ST.ord);if(ST.dir<0)q.set("ldir","d");if(ST.mk!=="br")q.set("lmk",ST.mk)}
 if(ST.l)q.set("l",ST.l);
 return q.toString()}
const wl=(s,n)=>String(s||"").split(/[|,]/).map(x=>x.trim()).filter(Boolean).slice(0,n||40);
function lnParse(q){
 const f=F0(),g=k=>q.get(k)||"",pick=(k,sep,ok)=>String(g(k)).split(sep).filter(x=>x&&ok(x)).slice(0,40);
 f.q=g("lq").slice(0,80);
 const has=k=>v=>(FOPT[k]||[]).map(String).includes(String(v));
 f.enc=pick("lenc","|",has("enc"));f.marca=pick("lmarca","|",has("marca"));f.cob=pick("lcob","|",has("cob"));f.uso=pick("luso",",",has("uso"));
 f.cat=pick("lcat",",",v=>/^[0-4]$/.test(v)).map(Number);f.ano=pick("lano",",",v=>/^\d{4}$/.test(v)).map(Number);
 const t=g("ltipo");f.tipo=t==="fixa"||t==="zoom"?t:"";const a=Number(g("lab"));f.ab=ABS.includes(a)?a:0;f.est=g("lest")==="1"?1:0;const fo=g("lfoco");f.foco=fo==="manual"||fo==="auto"?fo:"";
 const p=g("lpreco");f.preco=/^[0-3]$/.test(p)?Number(p):-1;f.min=g("lmin")==="1"?1:0;const cm=g("lcam");f.cam=B[cm]?cm:"";f.cad=f.cam&&g("lcad")==="1"?1:0;
 const o=g("lord");const mk=g("lmk");
 return{f,ord:ORD[o]?o:"focal",dir:g("ldir")==="d"?-1:1,mk:BANDS[mk]?mk:"br",sub:SUBS.includes(g("sub"))?g("sub"):null,l:/^[a-z0-9][a-z0-9-]{1,60}$/.test(g("l"))?g("l"):null}}
let LAST="",ENT=false;   /* ENT: a aba está abrindo; o endereço só é ajustado depois que tab() empurra a entrada do histórico */
function lnSync(push){
 if(window.__ct!=="lens"||ENT)return;
 const h="#"+window.enc();LAST=h;if(window.mesmoEnd?mesmoEnd(h):(h===location.hash||(h==="#"&&!location.hash)))return;
 try{history[push?"pushState":"replaceState"](null,"",h)}catch(e){}}
const encOld=window.enc;
window.enc=function(){const s=encOld();if(window.__ct!=="lens")return s;const q=lnQuery();return q?(s?s+"&":"")+q:s};

/* ---------- 8. catálogo ---------- */
const ctrl=(id,lab,inner)=>`<label class="ln-sel" for="${id}"><span>${lab}</span>${inner}</label>`;
function facetHtml(k){
 const fd=FD[k],o=FOPT[k]||[];if(!o.length)return"";
 return`<details class="ln-fd" data-fd="${k}"${FOPEN.has(k)?" open":""}><summary><span>${H(fd.t)}</span><b class="ln-fn" data-fn="${k}"></b></summary><div class="ln-chips" role="group" aria-label="${H(fd.t)}">${o.map(v=>`<button type="button" class="ln-chip" data-fk="${k}" data-fv="${H(v)}" aria-pressed="false"><span data-fl>${H(fd.lab(v))}</span><i data-fc></i></button>`).join("")}</div></details>`}
function catHtml(){
 return`<div class="ln-cat" id="ln-cat"><div class="ln-bar">
<div class="ln-search"><label class="ln-sr" for="ln-q">Buscar lentes</label><input id="ln-q" class="in" type="search" placeholder="Buscar por nome, marca, encaixe ou uso" autocomplete="off" maxlength="80"></div>
${ctrl("ln-ord","Ordenar por",`<select id="ln-ord" class="sl">${Object.entries(ORD).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>`)}
<button type="button" id="ln-dir" class="btn ln-ib"></button>
${ctrl("ln-mk","Preços de",`<select id="ln-mk" class="sl">${MKT.map(m=>`<option value="${m.k}">${m.n}</option>`).join("")}</select>`)}
<button type="button" id="ln-ftog" class="btn ln-ft2" aria-expanded="false" aria-controls="ln-fp">Filtros<b id="ln-fcount"></b></button></div>
<div class="ln-lay"><div class="ln-fp" id="ln-fp" role="region" aria-label="Filtros do catálogo">
<button type="button" id="ln-min" class="ln-sw" role="switch" aria-checked="false"><span class="ln-sk"></span><span><b>Só as que servem nas minhas câmeras</b><small id="ln-minx"></small></span></button>
${FKS.map(facetHtml).join("")}
<div class="ln-fa"><button type="button" class="btn" data-ln-clear>Limpar filtros</button><button type="button" class="btn p ln-fclose" data-ln-fclose></button></div></div>
<div class="ln-res"><div id="ln-ctx"></div><p class="ln-st" id="ln-st" role="status" aria-live="polite"></p><div class="ln-afs" id="ln-af"></div><div id="ln-emp"></div><ul class="ln-grid" id="ln-grid" role="list"></ul><div class="ln-more" id="ln-more"></div></div></div></div>`}
function cardHtml(l){
 const d=l.$,pr=priceOf(l,ST.mk),sv=servesMine(l),usos=d.usos.slice(0,3);
 const bits=[l.encaixe,l.tipo==="zoom"?"Zoom":l.tipo==="fixa"?"Fixa":null,l.foco==null?null:l.foco==="manual"?"Manual":"AF",d.est?"Estabilizada":null,l.especial?(ESP[l.especial]||l.especial):null].filter(Boolean);
 const mt=[["Peso",isN(l.peso_g)?nf(l.peso_g)+" g":"—"],["Rosca",isN(l.filtro_mm)?"Ø"+nx(l.filtro_mm,1)+" mm":"sem rosca"],["Foco mín.",isN(l.dist_min_foco_m)?nx(l.dist_min_foco_m,2)+" m":"—"]];
 return`<li class="ln-li"><article class="ln-card" style="--bc:${H(d.col)}"><div class="ln-art" data-lid="${H(l.id)}">${artSvg(l)}</div><div class="ln-bd">
<p class="ln-k"><span>${H(l.marca||"Marca não informada")}</span>${d.ano!=null?`<span>${d.ano}</span>`:""}</p>
<p class="ln-nm" aria-hidden="true"><b class="ln-f">${focTxt(l)}<small>mm</small></b><b class="ln-a">${apTxt(l)}</b></p>
<h3 class="ln-n"><button type="button" class="ln-open" data-ln-open="${H(l.id)}">${H(lnome(l))}</button></h3>
<p class="ln-pl">${bits.map(b=>`<span>${H(b)}</span>`).join("")}</p>${usos.length?`<p class="ln-us">${usos.map(u=>`<span>${H(USO[u]||u)}</span>`).join("")}</p>`:""}
<dl class="ln-mt">${mt.map(x=>`<div><dt>${x[0]}</dt><dd>${H(x[1])}</dd></div>`).join("")}</dl>
<p class="ln-pr">${pr?`<span class="ln-pv">${H(priceTxt(pr,ST.mk))}</span>${pbadge(pr,true)}`:`<span class="ln-pv ln-no">sem estimativa de preço</span>`}</p>
${sv?`<p class="ln-fit ${sv.f.c}">${H(fitBadge(sv.f,sv.c))}</p>`:""}</div></article></li>`}
function syncFacets(){
 const f=ST.f;
 FKS.forEach(k=>{
  const base=L.filter(l=>pass(l,f,k)),cn=new Map();base.forEach(l=>FD[k].val(l).forEach(v=>cn.set(v,(cn.get(v)||0)+1)));
  qa('.ln-chip[data-fk="'+k+'"]').forEach(b=>{
   const raw=b.dataset.fv,v=FD[k].num?Number(raw):raw,on=FD[k].m?f[k].includes(v):f[k]===v,n=cn.get(v)||0;
   b.setAttribute("aria-pressed",on?"true":"false");b.disabled=!on&&!n;b.classList.toggle("z",!n&&!on);qs("[data-fc]",b).textContent=n;
   if(k==="preco")qs("[data-fl]",b).textContent=bandTxt(ST.mk,v)});
  const nb=qs('[data-fn="'+k+'"]'),a=FD[k].m?f[k].length:facetOn(k,f)?1:0;if(nb){nb.textContent=a?a:"";nb.hidden=!a}});
 const sw=qs("#ln-min");if(sw){sw.setAttribute("aria-checked",f.min?"true":"false");const my=myCams();qs("#ln-minx").textContent=my.length?"Suas câmeras (★ Minhas): "+my.map(camName).slice(0,4).join(", ")+(my.length>4?" e mais "+(my.length-4):""):"Você ainda não marcou câmeras com ★. Marque na ficha de uma câmera, no mapa."}}
function activeList(){
 const f=ST.f,o=[];if(f.q)o.push(["q","","Busca: “"+f.q+"”"]);
 FKS.forEach(k=>{if(!facetOn(k,f))return;(FD[k].m?f[k]:[f[k]]).forEach(v=>o.push([k,v,FD[k].t+": "+FD[k].lab(v)]))});
 if(f.min)o.push(["min","","Só as que servem nas minhas câmeras"]);return o}
function renderList(){
 const g=qs("#ln-grid");if(!g)return;
 const all=L.filter(l=>pass(l,ST.f)),a=sorted(all),n=a.length,show=a.slice(0,ST.n);ST.cnt=n;
 if(IOA)IOA.disconnect();
 g.innerHTML=show.map(cardHtml).join("");qa(".ln-art",g).forEach(b=>{const l=LI[b.dataset.lid];if(l)watchArt(b,l)});
 qs("#ln-st").textContent=!L.length?"":n+" "+(n===1?"lente":"lentes")+(n!==L.length?" de "+L.length:"")+(show.length<n?" (mostrando "+show.length+")":"");
 const emp=qs("#ln-emp");
 emp.innerHTML=!L.length?`<div class="ln-es"><h3>O catálogo de lentes ainda está sendo montado</h3><p>Ainda não há lentes cadastradas. Enquanto isso, a ferramenta de encaixes e adaptadores já funciona.</p><button type="button" class="btn p" data-ln-sub="enc">Ver encaixes e adaptadores</button></div>`
  :!n?`<div class="ln-es"><h3>Nenhuma lente com esses filtros</h3><p>Tente tirar algum filtro ou mudar a busca.</p><button type="button" class="btn p" data-ln-clear>Limpar filtros</button></div>`:"";
 const m=qs("#ln-more");m.innerHTML=show.length<n?`<button type="button" class="btn" data-ln-more>Mostrar mais ${Math.min(PAGE,n-show.length)} (restam ${n-show.length})</button>`:"";
 const af=activeList();qs("#ln-af").innerHTML=af.length?af.map(x=>`<button type="button" class="ln-af" data-ln-rm="${x[0]}" data-v="${H(x[1])}">${H(x[2])}<span aria-hidden="true">${ico("x")||"×"}</span><span class="ln-sr"> (remover filtro)</span></button>`).join("")+(af.length>1?`<button type="button" class="ln-af ln-afc" data-ln-clear>Limpar tudo</button>`:""):"";
 const fc=qs("#ln-fcount");fc.textContent=af.length?af.length:"";fc.hidden=!af.length;
 const c=B[ST.f.cam];qs("#ln-ctx").innerHTML=c?`<div class="ln-cx"><p>${ST.f.cad?"Lentes que servem na":"Lentes do encaixe da"} <b>${H(camName(c))}</b>${ST.f.cad?" (direto ou com adaptador)":" ("+H((c.mts||[]).join(" + "))+")"}.</p><span><button type="button" class="btn" data-ln-cad>${ST.f.cad?"Só o encaixe da câmera":"Incluir as que servem com adaptador"}</button> <button type="button" class="btn" data-ln-clear>Ver todas</button></span></div>`:"";
 const fcl=qs(".ln-fclose");if(fcl)fcl.textContent=n?"Ver "+n+" "+(n===1?"lente":"lentes"):"Fechar filtros"}
function syncCtl(){
 const o=qs("#ln-ord");if(!o)return;o.value=ST.ord;qs("#ln-mk").value=ST.mk;const q=qs("#ln-q");if(q&&q!==document.activeElement&&q.value!==ST.f.q)q.value=ST.f.q;
 const d=qs("#ln-dir");d.innerHTML=(ico(ST.dir>0?"sortu":"sortd")||(ST.dir>0?"↑":"↓"))+`<span class="ln-sr">${ST.dir>0?"Ordem crescente. Tocar para inverter":"Ordem decrescente. Tocar para inverter"}</span>`;d.title=ST.dir>0?"Ordem crescente (tocar para inverter)":"Ordem decrescente (tocar para inverter)"}
function refresh(push){syncFacets();renderList();syncCtl();lnSync(!!push)}
function toggleF(k,vs){
 const fd=FD[k],f=ST.f,v=fd.num?Number(vs):vs;
 if(fd.m){const i=f[k].indexOf(v);if(i<0)f[k].push(v);else f[k].splice(i,1)}else f[k]=f[k]===v?OFFV(k):v;
 ST.n=PAGE;refresh()}
function clearF(){const c=ST.f.cam;ST.f=F0();ST.n=PAGE;void c;refresh()}

/* ---------- 10. ficha da lente (janela) ---------- */
const arr=a=>Array.isArray(a)?a.filter(x=>typeof x==="string"&&x.trim()):[];
const COBSENS={"full frame":"ff","APS-C":"apsc","APS-H":"apsh","Micro 4/3":"m43","Four Thirds":"m43","1 polegada":"1pol","médio formato 645":"mf645","médio formato 6x6":"mf66","médio formato 6x7":"mf67","médio formato 44x33":"mf44","meio-quadro":"apsc"};
const CAR=[["nitidez_aberta","Nitidez com a abertura máxima",0],["vinheta_aberta","Vinheta com a abertura máxima",1],["bokeh","Qualidade do desfoque (bokeh)",0],["aberracao_cromatica","Aberração cromática",1],["flare","Controle de flare e reflexos",0]];
const SEN_ALL=()=>{const o=sensors().slice();SENS_FB.forEach(s=>{if(!o.some(x=>x.id===s.id))o.push(s)});return o};
const sensById=id=>SEN_ALL().find(s=>s.id===id)||null;
const lnLink=id=>location.href.split("#")[0]+"#t=lens&l="+encodeURIComponent(id);
function similar(l){
 const d=l.$;if(d.pc<0)return[];
 return L.filter(x=>x!==l&&x.encaixe===l.encaixe&&x.$.pc===d.pc).map(x=>[x,Math.abs(Math.log((x.$.gm||1)/(d.gm||1)))+Math.abs(Math.log2((x.$.ab||4)/(d.ab||4)))*.4]).sort((a,b)=>a[1]-b[1]).slice(0,6).map(x=>x[0])}
function bar5(v,worse){let s="";for(let i=1;i<=5;i++)s+=`<i${i<=v?" class=\"on\"":""}></i>`;return`<span class="ln-b5${worse?" w":""}" role="img" aria-label="${v} de 5">${s}</span>`}
function caraterHtml(l){
 const c=l.carater;if(!c||typeof c!=="object")return"";
 const rows=CAR.filter(r=>isN(c[r[0]])&&c[r[0]]>=1&&c[r[0]]<=5).map(r=>`<div class="ln-rt"><span>${r[1]}</span>${bar5(c[r[0]],r[2])}<b>${c[r[0]]}/5</b></div>`).join("");
 const ex=[typeof c.distorcao==="string"&&c.distorcao?`<p><b>Distorção:</b> ${H(c.distorcao)}</p>`:"",typeof c.fontes==="string"&&c.fontes?`<p class="sub">Base: ${H(c.fontes)}</p>`:""].join("");
 if(!rows&&!ex)return"";
 return`<div class="ln-sc"><h3>Caráter óptico <span class="ln-ed">avaliação editorial</span></h3>${rows?`<div class="ln-rts">${rows}</div><p class="sub">Notas de 1 a 5, resumo editorial de testes e revisões, não medição própria. Em vinheta e aberração cromática, nota maior é pior; nas demais, maior é melhor.</p>`:""}${ex}</div>`}
function specRows(l){
 const d=l.$,yr=d.ano!=null?(isN(l.ano_fim)&&l.ano_fim!==d.ano?d.ano+" a "+l.ano_fim:"desde "+d.ano):null;
 const foc=l.foco==null?null:FOCOL[l.foco]||l.foco,mm=isN(l.dist_min_foco_m);
 const R=[["Encaixe",l.encaixe],["Tipo",l.tipo==="zoom"?"Zoom":l.tipo==="fixa"?"Objetiva fixa":l.tipo],["Distância focal",d.f0==null?null:focTxt(l)+" mm"],["Abertura máxima",d.ab==null?null:apTxt(l)],["Abertura mínima",isN(l.ab_min)?"f/"+apN(l.ab_min):null],
  ["Cobertura do sensor",l.cobertura?cobN(l.cobertura):null],["Lançamento",yr],["Peso",isN(l.peso_g)?nf(l.peso_g)+" g":null],["Rosca do filtro",isN(l.filtro_mm)?"Ø "+nx(l.filtro_mm,1)+" mm":"Sem rosca para filtro"],["Distância mínima de foco",mm?nx(l.dist_min_foco_m,2)+" m":null],
  ["Foco",foc],["Motor de foco",l.motor],["Estabilização",l.estabilizacao],["Lâminas do diafragma",isN(l.lamelas)?String(l.lamelas):null],["Construção óptica",l.construcao],["Vedação",l.vedada===true?"Sim, contra poeira e umidade":l.vedada===false?"Não":null],["Tipo especial",l.especial?(ESP[l.especial]||l.especial):null],
  ["Substitui",l.substitui],["Substituída por",l.substituida_por],["Notas de adaptação",l.notas_adaptacao]];
 return R.filter(r=>r[1]!=null&&String(r[1]).trim()!=="").map(r=>`<tr><th scope="row">${r[0]}</th><td>${H(Array.isArray(r[1])?r[1].join(", "):r[1])}</td></tr>`).join("")}
function pricesHtml(l){
 const rows=MKT.map(m=>{const r=priceOf(l,m.k);
  if(!r)return`<div class="ln-p3"><b>${m.n}</b><span class="ln-no">sem estimativa</span></div>`;
  const eq=m.k==="br"?"":` <small class="sub">≈ R$ ${rbrl(toBRL((r.lo+r.hi)/2,m.k)).toLocaleString("pt-BR")}</small>`;
  const how=r.conf==="e"?`<small class="sub">US$ ${nx(r.usd[0],0)} a ${nx(r.usd[1],0)} × câmbio × fator geral ${nx(r.f,2)} (${r.g==="fil"?"lente manual":"lente automática"})</small>`:psrc(r);
  return`<div class="ln-p3"><b>${m.n}</b><span class="ln-pv">${H(priceTxt(r,m.k))}${eq}</span>${pbadge(r)}<div class="ln-ph">${how}</div></div>`}).join("");
 const p=l.preco||{},u=Array.isArray(p.usd)?p.usd:null;
 return`<div class="ln-sc"><h3>Preço de usada</h3><div class="ln-p3s">${rows}</div>${u&&isN(u[0])&&isN(u[1])?`<p class="sub">Faixa de partida: US$ ${nx(u[0],0)} a ${nx(u[1],0)}, usada em bom estado, mercado internacional${p.ref?" ("+H(String(p.ref).replace(/[.\s]+$/,""))+(p.data?", "+H(p.data):"")+")":""}. Para lentes o fator é geral, sem calibração própria: a estimativa é mais grosseira que a das câmeras. <button type="button" class="lk" data-px>Como calculamos os preços</button></p>`:""}</div>`}
function fovSrc(){
 const o=[];const mine=myCams().map(c=>({k:"c:"+c.id,t:"★ "+camName(c)+" · "+sensTxt(camSensor(c)),s:camSensor(c)})).filter(x=>x.s);
 if(mine.length)o.push({g:"★ Minhas câmeras",o:mine});
 o.push({g:"Formatos de sensor",o:SEN_ALL().map(s=>({k:"f:"+s.id,t:s.nome+" · "+nx(s.w,1)+"×"+nx(s.h,1)+" mm",s}))});return o}
function srcResolve(k){
 if(!k)return null;if(k[0]==="c"){const c=B[k.slice(2)],s=camSensor(c);return s?{s,t:camName(c)}:null}
 const s=sensById(k.slice(2));return s?{s,t:s.nome}:null}
function fovOpts(sel,extra){
 return fovSrc().map(g=>`<optgroup label="${H(g.g)}">${g.o.map(x=>`<option value="${H(x.k)}"${x.k===sel?" selected":""}>${H(x.t)}</option>`).join("")}</optgroup>`).join("")+(extra||"")}
function fovWedge(th,ref){
 const R=96,cx=14,cy=60,pt=a=>{const r=a*Math.PI/360;return[cx+R*Math.cos(r),cy-R*Math.sin(r),cx+R*Math.cos(r),cy+R*Math.sin(r)]};
 const w=a=>{const p=pt(Math.min(a,179));return`M${cx} ${cy}L${r1(p[0])} ${r1(p[1])}A${R} ${R} 0 ${a>180?1:0} 1 ${r1(p[2])} ${r1(p[3])}Z`};
 return`<svg class="ln-fovs" viewBox="0 0 120 120" role="img" aria-label="Diagrama do ângulo de visão: ${nx(th,1)} graus na horizontal"><path class="ln-fw" d="${w(th)}"/>${ref&&Math.abs(ref-th)>.3?`<path class="ln-fr" d="${w(ref)}"/>`:""}<circle cx="${cx}" cy="${cy}" r="3.5" class="ln-fc"/></svg>`}
function fovBody(l,key,f,camTxt){
 const rs=srcResolve(key),out=qs("#ln-fov-out");if(!rs||!out)return;
 const s=rs.s,v=fovOf(s,f),e=equivOf(s,f,l.$.ab||0),cir=(COB[l.cobertura]||{}).c,dg=Math.hypot(s.w,s.h),warn=cir&&cir<dg*.97;
 const cat=CATF[catPt(e.f35)].n.toLowerCase();
 out.innerHTML=`<div class="ln-fovrow">${fovWedge(v.h,fovDeg(36,50))}<div><p class="ln-fnum"><b>${nx(v.h,1)}°</b> horizontal <span>·</span> <b>${nx(v.v,1)}°</b> vertical <span>·</span> <b>${nx(v.d,1)}°</b> diagonal</p><p>Em <b>${H(rs.t)}</b> (${nx(s.w,1)}×${nx(s.h,1)} mm) esta lente mostra o mesmo enquadramento que uma de <b>${nx(e.f35,0)} mm</b> no full frame (${cat}). Fator de corte ${nx(e.crop,2)}×${l.$.ab?`; a profundidade de campo equivale a <b>f/${nx(e.n35,1)}</b> no full frame`:""}.</p>${warn?`<p class="ln-fit mid">Esta lente cobre só um círculo de imagem de cerca de ${nx(cir,1)} mm (${H(cobN(l.cobertura))}); este sensor tem ${nx(dg,1)} mm de diagonal. Aparecem cantos escuros ou a câmera recorta a imagem.</p>`:""}<p class="sub">Tracejado: 50 mm no full frame (39,6°), de referência.</p></div></div>`}
function fovHtml(l){
 const d=l.$,key0=(()=>{const m=myCams().find(c=>camSensor(c));if(m)return"c:"+m.id;const sid=COBSENS[l.cobertura];return"f:"+(sid||"ff")})();
 const zoom=d.f0!=null&&d.f1!=null&&d.f1>d.f0;
 return`<div class="ln-sc" id="ln-fov"><h3>Campo de visão no seu sensor</h3><div class="ln-fctl"><label class="ln-sel"><span>Câmera ou formato</span><select id="ln-fov-s" class="sl">${fovOpts(key0)}</select></label>
<label class="ln-sel"><span>Outra câmera do site</span><input id="ln-fov-c" class="in" list="ln-dl" placeholder="Digite o nome da câmera" autocomplete="off"></label>
${zoom?`<label class="ln-sel"><span>Distância focal: <b id="ln-fov-fv">${nx(d.f0,0)} mm</b></span><input id="ln-fov-f" type="range" min="${d.f0}" max="${d.f1}" step="1" value="${d.f0}"></label>`:""}</div>
<div id="ln-fov-out" role="status" aria-live="polite"></div>
<datalist id="ln-dl">${C.filter(c=>!c.fixed&&camSensor(c)).map(c=>`<option value="${H(camName(c))} (${c.y})">`).join("")}</datalist></div>`}
function updFov(l){
 const s=qs("#ln-fov-s");if(!s)return;const r=qs("#ln-fov-f");const f=r?Number(r.value):l.$.f0;
 if(qs("#ln-fov-fv"))qs("#ln-fov-fv").textContent=nx(f,0)+" mm";
 if(f==null||!isN(f)){qs("#ln-fov-out").textContent="Esta lente não tem distância focal cadastrada.";return}
 fovBody(l,s.value,f)}
function fitList(l){
 const my=myCams();
 if(!my.length)return`<p class="sub">Você ainda não marcou câmeras com ★. Marque na ficha de uma câmera, no mapa, e aqui aparece se esta lente serve nelas.</p>`;
 return`<ul class="ln-fl">${mineFit(l).map(x=>`<li><p class="ln-fit ${x.f.c}"><b>${H(camName(x.c))}:</b> ${H(x.f.t)}</p>${x.f.l.length?`<details><summary>Como funciona</summary><ul>${x.f.l.map(t=>`<li>${H(t)}</li>`).join("")}</ul></details>`:""}</li>`).join("")}</ul>`}
function camChips(ids){return ids.map(c=>`<button type="button" class="cc" style="--b:${H(brandCol(c.b))}" data-tg="${H(c.id)}">${H(camName(c))}<small>${c.y}</small></button>`).join("")}
function detailHtml(l){
 const d=l.$,usos=d.usos,fortes=arr(l.pontos_fortes),fracos=arr(l.pontos_fracos),cams=C.filter(c=>!c.fixed&&c.mts.includes(l.encaixe)).sort((a,b)=>a.y-b.y);
 const kit=arr(l.kit_com).map(id=>B[id]).filter(Boolean),sim=similar(l),srcs=(Array.isArray(l.fontes)?l.fontes:[]).filter(x=>x&&typeof x==="object"&&x.t);
 const conf=l.confianca==="alta"?"Especificações conferidas em duas ou mais fontes independentes.":l.confianca==="media"?"Confiança média: confira as especificações antes de comprar.":"";
 return`<div class="mh"><b>${H(lnome(l))}</b><button type="button" class="btn" data-x>Fechar</button></div>
<div class="ln-det" style="--bc:${H(d.col)}"><div class="ln-dl"><div class="ln-art ln-art-l" data-lid="${H(l.id)}">${artSvg(l,"Ilustração esquemática da lente, sem foto")}</div>
<p class="ln-pc" id="ln-pc" hidden></p>
<p class="ln-k"><span>${H(l.marca||"Marca não informada")}</span>${d.ano!=null?`<span>${d.ano}</span>`:""}</p>
<p class="ln-nm"><b class="ln-f">${focTxt(l)}<small>mm</small></b><b class="ln-a">${apTxt(l)}</b></p>
<p class="ln-pl">${[l.encaixe,l.tipo==="zoom"?"Zoom":l.tipo==="fixa"?"Fixa":null,l.foco==null?null:l.foco==="manual"?"Manual":"AF",d.est?"Estabilizada":null,l.especial?(ESP[l.especial]||l.especial):null,l.vedada===true?"Vedada":null].filter(Boolean).map(b=>`<span>${H(b)}</span>`).join("")}</p>
${usos.length?`<p class="ln-us">${usos.map(u=>`<span>${H(USO[u]||u)}</span>`).join("")}</p>`:""}
<div class="ln-act"><button type="button" class="btn p" data-ln-copy="${H(l.id)}">${ico("link")||""}Copiar link da lente</button><span class="ln-cp" id="ln-cp" role="status" aria-live="polite"></span></div>
${conf?`<p class="sub">${conf}</p>`:""}</div>
<div class="ln-dr">${typeof l.resumo==="string"&&l.resumo?`<p class="ln-lead">${H(l.resumo)}</p>`:""}
${pricesHtml(l)}
${fortes.length||fracos.length?`<div class="ln-pc2">${fortes.length?`<div class="ln-sc ln-ps"><h3>Pontos fortes</h3><ul>${fortes.map(x=>`<li>${H(x)}</li>`).join("")}</ul></div>`:""}${fracos.length?`<div class="ln-sc ln-pf"><h3>Pontos fracos</h3><ul>${fracos.map(x=>`<li>${H(x)}</li>`).join("")}</ul></div>`:""}</div>`:""}
${typeof l.dica_usada==="string"&&l.dica_usada?`<div class="ln-tip"><h3>Dica para comprar usada</h3><p>${H(l.dica_usada)}</p></div>`:""}
${typeof l.curiosidade==="string"&&l.curiosidade?`<div class="ln-sc"><h3>Curiosidade</h3><p>${H(l.curiosidade)}</p></div>`:""}
${caraterHtml(l)}
<div class="ln-sc"><h3>Ficha técnica</h3><table class="ln-spec"><tbody>${specRows(l)}</tbody></table></div>
${d.f0!=null?fovHtml(l):""}
<div class="ln-sc"><h3>Serve nas suas câmeras?</h3>${fitList(l)}</div>
<div class="ln-sc"><h3>Câmeras do site com este encaixe</h3>${cams.length?`<p class="sub">${plr(cams.length,"câmera","câmeras")} com encaixe ${H(l.encaixe)}.</p><div class="ln-cams">${camChips(cams.slice(0,14))}${cams.length>14?`<span class="sub">e mais ${cams.length-14}</span>`:""}</div><button type="button" class="btn" data-ln-map="${H(l.encaixe)}">Ver todas no mapa</button>`:`<p class="sub">Nenhuma câmera do site usa o encaixe ${H(l.encaixe)} de forma nativa.</p>`}</div>
${kit.length?`<div class="ln-sc"><h3>Vendida em kit com</h3><div class="ln-cams">${camChips(kit)}</div></div>`:""}
${sim.length?`<div class="ln-sc"><h3>Lentes parecidas</h3><p class="sub">Mesma faixa de distância focal e mesmo encaixe.</p><ul class="ln-sim">${sim.map(x=>`<li><button type="button" class="ln-simb" data-ln-open="${H(x.id)}"><b>${focTxt(x)} mm ${apTxt(x)}</b><span>${H(lnome(x))}</span></button></li>`).join("")}</ul></div>`:""}
${srcs.length?`<div class="ln-sc"><h3>Fontes</h3><ul class="ln-src">${srcs.map(x=>`<li>${lnk(x.u,x.t)}</li>`).join("")}</ul></div>`:""}
</div></div>`}
function openLens(id,opener,noPush){
 const l=LI[id];if(!l)return;
 ST.l=id;const mc=qs("#mc"),md=qs("#modal");mc.innerHTML=detailHtml(l);mc.scrollTop=0;md.hidden=false;
 updFov(l);
 const box=qs("#mc .ln-art-l");if(box&&l.wiki){wikiPhoto(l.wiki).then(u=>{if(!u||!box.isConnected||box.querySelector("img"))return;const im=new Image();im.alt="Foto da lente: "+lnome(l);im.referrerPolicy="no-referrer";
  im.onload=()=>{if(!box.isConnected||box.querySelector("img"))return;box.appendChild(im);box.classList.add("ph");const c=qs("#ln-pc");if(c){c.hidden=false;c.innerHTML="Foto: "+lnk("https://en.wikipedia.org/wiki/"+encodeURIComponent(String(l.wiki).replace(/ /g,"_")),"Wikipédia (en)")+", reproduzida de lá"}};im.onerror=()=>{};im.src=u})}
 if(!noPush)lnSync(true)}
HOOK.open=openLens;
HOOK.close=()=>{const md=qs("#modal");if(md&&!md.hidden&&qs("#mc .ln-det"))md.hidden=true};
/* ao fechar a janela, tira a lente do link */
new MutationObserver(()=>{const md=qs("#modal");if(md&&md.hidden&&ST.l){ST.l=null;lnSync(false)}}).observe(qs("#modal"),{attributes:true,attributeFilter:["hidden"]});
document.addEventListener("click",e=>{
 const t=e.target;if(!t||!t.closest||!t.closest("#mc .ln-det"))return;let b;
 if(b=t.closest("[data-ln-copy]")){const url=lnLink(b.dataset.lnCopy),msg=qs("#ln-cp");
  const ok=()=>{if(msg)msg.textContent="Link copiado.";if(typeof toast==="function")try{toast("Link da lente copiado")}catch(x){}};
  const fb=()=>{try{const ta=document.createElement("textarea");ta.value=url;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();const r=document.execCommand("copy");ta.remove();if(r)ok();else throw 0}catch(x){if(msg)msg.innerHTML=`Copie o link: <input class="in" readonly value="${H(url)}" onfocus="this.select()">`}};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(ok,fb);else fb();return}
 if(b=t.closest("[data-ln-map]")){qs("#modal").hidden=true;goMount(b.dataset.lnMap);return}
});
document.addEventListener("change",e=>{const t=e.target;if(!t||!t.id||!ST.l||!LI[ST.l])return;const l=LI[ST.l];
 if(t.id==="ln-fov-s"){const c=qs("#ln-fov-c");if(c)c.value="";updFov(l)}
 else if(t.id==="ln-fov-c"){const v=t.value.trim();if(!v)return;const c=C.find(x=>(camName(x)+" ("+x.y+")")===v)||C.find(x=>qNorm(camName(x))===qNorm(v));const s=c&&camSensor(c);
  if(!s){t.setCustomValidity("Câmera não encontrada");t.reportValidity();t.setCustomValidity("");return}
  const sel=qs("#ln-fov-s");let o=qs("#ln-fov-o");if(!o){o=document.createElement("option");o.id="ln-fov-o";sel.prepend(o)}o.value="c:"+c.id;o.textContent="Câmera escolhida: "+camName(c)+" · "+sensTxt(s);sel.value=o.value;updFov(l)}});
document.addEventListener("input",e=>{const t=e.target;if(t&&t.id==="ln-fov-f"&&ST.l&&LI[ST.l])updFov(LI[ST.l])});

/* ---------- 11. guia de escolha (dados/guia_lentes.json) ---------- */
const GS={ck:new Set(),gq:""};                      /* marcas do checklist e busca do glossário: só na memória, somem ao recarregar */
const GRAV={alta:["Gravidade alta","alta"],media:["Gravidade média","media"],baixa:["Gravidade baixa","baixa"]};
const gid=s=>"g-"+String(s).replace(/[^a-zA-Z0-9_-]+/g,"-").slice(0,40);
function guiaData(){
 const G=DADOS.guia_lentes&&typeof DADOS.guia_lentes==="object"?DADOS.guia_lentes:{},A=k=>Array.isArray(G[k])?G[k]:[];
 return{sec:A("secoes").filter(s=>s&&typeof s==="object"&&s.id&&s.titulo),gl:A("glossario").filter(g=>g&&g.termo&&g.def),ck:A("checklist_usada").filter(c=>c&&c.item),us:A("usos").filter(u=>u&&u.uso),fo:A("fontes").filter(f=>f&&f.t),sen:A("sensores").filter(s=>s&&isN(s.w)&&isN(s.h))}}
function guiaHtml(){
 const g=guiaData();
 if(!g.sec.length&&!g.gl.length&&!g.ck.length&&!g.us.length)return`<div class="ln-es"><h3>O guia de escolha ainda está sendo escrito</h3><p>Quando estiver pronto, ele traz explicações sobre distância focal, abertura e sensores, um glossário, um checklist para comprar lente usada e uma tabela de qual lente serve para cada uso.</p></div>`;
 const toc=[...g.sec.map(s=>[gid(s.id),s.titulo]),g.us.length?["g-usos","Qual lente para cada uso"]:null,g.ck.length?["g-checklist","Checklist para comprar lente usada"]:null,g.gl.length?["g-glossario","Glossário"]:null,g.sen.length?["g-sensores","Tamanhos de sensor"]:null,g.fo.length?["g-fontes","Fontes"]:null].filter(Boolean);
 const idOf=id=>{const s=g.sec.find(x=>x.id===id);return s?gid(s.id):null};
 const secs=g.sec.map(s=>{
  const corpo=arr(s.corpo),vt=arr(s.ver_tambem).map(id=>({id:idOf(id),t:(g.sec.find(x=>x.id===id)||{}).titulo})).filter(x=>x.id);
  return`<article class="ln-gs" id="${gid(s.id)}" tabindex="-1"><h3>${H(s.titulo)}</h3>${s.resumo?`<p class="ln-gres">${H(s.resumo)}</p>`:""}${corpo.map(t=>`<p>${H(t)}</p>`).join("")}
${s.formula?`<div class="ln-form"><span>Fórmula</span><code>${H(s.formula)}</code></div>`:""}${s.dica?`<div class="ln-tip"><h4>Dica</h4><p>${H(s.dica)}</p></div>`:""}
${vt.length?`<p class="ln-vt">Ver também: ${vt.map(x=>`<button type="button" class="lk" data-ln-go="${x.id}">${H(x.t)}</button>`).join(", ")}</p>`:""}</article>`}).join("");
 const usos=g.us.length?`<article class="ln-gs" id="g-usos" tabindex="-1"><h3>Qual lente para cada uso</h3><p class="ln-gres">Pontos de partida, não regras. As distâncias focais valem para full frame; em outros sensores, divida pelo fator de corte.</p>
<div class="ln-tw"><table class="ln-ut"><thead><tr><th scope="col">Uso</th><th scope="col">Distância focal</th><th scope="col">Abertura</th><th scope="col">Dica</th>${L.length?`<th scope="col"><span class="ln-sr">Catálogo</span></th>`:""}</tr></thead><tbody>${g.us.map(u=>`<tr><th scope="row" data-l="Uso">${H(USO[u.uso]||u.uso)}</th><td data-l="Distância focal">${H(u.focais_ff||"—")}</td><td data-l="Abertura">${H(u.abertura||"—")}</td><td data-l="Dica">${H(u.dica||"")}</td>${L.length?`<td>${FOPT.uso&&FOPT.uso.includes(u.uso)?`<button type="button" class="btn" data-ln-uso="${H(u.uso)}">Ver lentes</button>`:""}</td>`:""}</tr>`).join("")}</tbody></table></div></article>`:"";
 const ck=g.ck.length?`<article class="ln-gs" id="g-checklist" tabindex="-1"><h3>Checklist para comprar lente usada</h3><p class="ln-gres">Marque o que você já conferiu. As marcas não são salvas: somem ao recarregar a página.</p>
<ul class="ln-ck" role="list">${g.ck.map((c,i)=>{const gr=GRAV[c.gravidade]||["Gravidade não informada","baixa"],on=GS.ck.has(i);return`<li class="ln-ci ${gr[1]}"><label><input type="checkbox" data-ln-ck="${i}"${on?" checked":""}><span class="ln-cb"><b>${H(c.item)}</b><em class="ln-gv">${gr[0]}</em><small>${H(c.como||"")}</small></span></label></li>`}).join("")}</ul>
<p class="ln-cpg"><span id="ln-ckp" role="status" aria-live="polite"></span> <button type="button" class="btn" data-ln-ckreset>Desmarcar tudo</button></p></article>`:"";
 const gl=g.gl.length?`<article class="ln-gs" id="g-glossario" tabindex="-1"><h3>Glossário</h3><div class="ln-gq"><label class="ln-sr" for="ln-gq">Buscar no glossário</label><input id="ln-gq" class="in" type="search" placeholder="Buscar termo" autocomplete="off" value="${H(GS.gq)}"></div><p class="sub" id="ln-gn" role="status" aria-live="polite"></p><dl class="ln-gl">${g.gl.slice().sort((a,b)=>String(a.termo).localeCompare(String(b.termo),"pt-BR")).map(x=>`<div class="ln-gt" data-k="${H(qNorm(x.termo+" "+x.def))}"><dt>${H(x.termo)}</dt><dd>${H(x.def)}</dd></div>`).join("")}</dl></article>`:"";
 const se=g.sen.length?`<article class="ln-gs" id="g-sensores" tabindex="-1"><h3>Tamanhos de sensor</h3><p class="ln-gres">Medidas reais em milímetros e fator de corte (quanto a distância focal “vale” a mais que no full frame).</p><div class="ln-tw"><table class="ln-ut ln-st2"><thead><tr><th scope="col">Sensor</th><th scope="col">Medida</th><th scope="col">Fator de corte</th></tr></thead><tbody>${g.sen.map(s=>`<tr><th scope="row" data-l="Sensor">${H(s.nome||s.id)}</th><td data-l="Medida">${nx(s.w,1)} × ${nx(s.h,1)} mm</td><td data-l="Fator de corte">${nx(cropOf(s),2)}×</td></tr>`).join("")}</tbody></table></div></article>`:"";
 const fo=g.fo.length?`<article class="ln-gs" id="g-fontes" tabindex="-1"><h3>Fontes</h3><ul class="ln-src">${g.fo.map(f=>`<li>${lnk(f.u,f.t)}</li>`).join("")}</ul></article>`:"";
 return`<div class="ln-guia"><nav class="ln-toc" aria-label="Índice do guia"><p class="ln-toct">Neste guia</p><ul>${toc.map(t=>`<li><button type="button" data-ln-go="${t[0]}">${H(t[1])}</button></li>`).join("")}</ul></nav><div class="ln-gm">${secs}${usos}${ck}${gl}${se}${fo}</div></div>`}
function ckProg(){const g=guiaData(),n=g.ck.length,k=[...GS.ck].filter(i=>i<n).length,e=qs("#ln-ckp");if(e)e.textContent=n?k+" de "+n+" itens conferidos":""}
function glFilter(){
 const w=qNorm(GS.gq).split(/\s+/).filter(Boolean);let n=0;
 qa("#ln-p-guia .ln-gt").forEach(d=>{const sh=w.every(x=>d.dataset.k.includes(x));d.hidden=!sh;if(sh)n++});
 const e=qs("#ln-gn");if(e)e.textContent=!qa("#ln-p-guia .ln-gt").length?"":n?(w.length?plr(n,"termo encontrado","termos encontrados"):plr(n,"termo","termos")):"Nenhum termo encontrado. Tente outra palavra."}
/* rola só a aba (#lens); scrollIntoView mexeria também no #app, que tem overflow oculto */
function lnScrollTo(el){const sc=qs("#lens"),tb=qs("#ln-tabs"),top=sc.scrollTop+el.getBoundingClientRect().top-sc.getBoundingClientRect().top-(tb?tb.offsetHeight:0)-6;sc.scrollTo({top:Math.max(0,top),behavior:RM.matches?"auto":"smooth"})}
RENDER.guia=p=>{p.innerHTML=guiaHtml();ckProg();glFilter()};
document.addEventListener("click",e=>{
 const t=e.target;if(!t||!t.closest||!t.closest("#ln-p-guia"))return;let b;
 if(b=t.closest("[data-ln-go]")){const el=document.getElementById(b.dataset.lnGo);if(el){lnScrollTo(el);el.focus({preventScroll:true})}return}
 if(b=t.closest("[data-ln-uso]")){const f=F0(),u=b.dataset.lnUso;if(FOPT.uso.includes(u))f.uso=[u];ST.f=f;ST.n=PAGE;showSub("cat",true);return}
 if(t.closest("[data-ln-ckreset]")){GS.ck.clear();qa("#ln-p-guia [data-ln-ck]").forEach(i=>{i.checked=false});ckProg();return}});
document.addEventListener("change",e=>{const t=e.target;if(t&&t.dataset&&t.dataset.lnCk!==undefined&&t.closest("#ln-p-guia")){const i=Number(t.dataset.lnCk);if(t.checked)GS.ck.add(i);else GS.ck.delete(i);ckProg()}});
document.addEventListener("input",e=>{const t=e.target;if(t&&t.id==="ln-gq"){GS.gq=t.value.slice(0,60);glFilter()}});

/* ---------- 12. calculadoras (as contas estão na seção 2; aqui só a tela) ---------- */
const LIM={f:[1,2000],n:[.7,64],d:[.05,10000],st:[0,8]};
const fmtD=m=>!isFinite(m)?"infinito":m<1?nx(m*100,m<.1?1:0)+" cm":m<10?nx(m,2)+" m":m<100?nx(m,1)+" m":nx(m,0)+" m";
function numIn(id,lab,val,hint,unit){return`<div class="ln-fld"><label for="${id}">${lab}</label><span class="ln-inw"><input id="${id}" class="in" type="text" inputmode="decimal" autocomplete="off" value="${H(val)}" aria-describedby="${id}-h"><i>${unit}</i></span><small id="${id}-h">${hint}</small></div>`}
function readN(id,lim,nome,un){
 const e=qs("#"+id),v=e?parseNum(e.value):NaN,bad=!isFinite(v)||v<lim[0]||v>lim[1];
 if(e)e.setAttribute("aria-invalid",bad?"true":"false");
 return{v,err:bad?`${nome}: digite um número entre ${nx(lim[0],lim[0]<1?1:0)} e ${nx(lim[1],0)} ${un}.`:null}}
const eout=(id,h)=>{const o=qs("#"+id);if(o)o.innerHTML=h};
const errs=a=>`<ul class="ln-err" role="alert">${a.map(x=>`<li>${H(x)}</li>`).join("")}</ul>`;
const camOpts=(selKey,extra)=>{const mine=myCams();return(mine.length?`<optgroup label="★ Minhas câmeras">${mine.map(c=>`<option value="c:${H(c.id)}"${"c:"+c.id===selKey?" selected":""}>${H(camName(c))}</option>`).join("")}</optgroup>`:"")+(extra||"")};
function camPick(sel,inp,dl){
 const v=qs("#"+inp).value.trim();if(!v)return null;
 const c=C.find(x=>(camName(x)+" ("+x.y+")")===v)||C.find(x=>qNorm(camName(x))===qNorm(v));return c||null}
function csSensor(){const s=qs("#ln-cs");return s?srcResolve(s.value):null}
function calcHtml(){
 const key0=(()=>{const m=myCams().find(c=>camSensor(c));return m?"c:"+m.id:"f:ff"})(),mine0=myCams()[0],mounts=FL.map(x=>x[0]).sort((a,b)=>a.localeCompare(b,"pt-BR")),covs=Object.keys(COB);
 return`<div class="ln-calc"><div class="ln-cbox ln-cs"><h3>Sensor</h3><p class="sub">Vale para os três primeiros cálculos. Escolha uma das suas câmeras (★), um formato de sensor ou outra câmera do site.</p>
<div class="ln-fctl"><label class="ln-sel"><span>Câmera ou formato</span><select id="ln-cs" class="sl">${fovOpts(key0)}</select></label><label class="ln-sel"><span>Outra câmera do site</span><input id="ln-cs-c" class="in" list="ln-dl-c" placeholder="Digite o nome da câmera" autocomplete="off"></label></div><p class="sub" id="ln-cs-i"></p></div>
<div class="ln-cgrid">
<article class="ln-cbox" id="ln-ca"><h3>Campo de visão e equivalência</h3><p class="sub">Quanto da cena cabe na foto, e a que distância focal e abertura isso equivale no full frame.</p><div class="ln-fr2">${numIn("ln-a-f","Distância focal","50","1 a 2.000","mm")}${numIn("ln-a-n","Abertura","1,8","0,7 a 64","f/")}</div><div class="ln-co" id="ln-ca-o" role="status" aria-live="polite" aria-atomic="true"></div></article>
<article class="ln-cbox" id="ln-cb"><h3>Profundidade de campo e hiperfocal</h3><p class="sub">Até onde a foto parece nítida em torno do ponto de foco.</p><div class="ln-fr2">${numIn("ln-b-f","Distância focal","50","1 a 2.000","mm")}${numIn("ln-b-n","Abertura","1,8","0,7 a 64","f/")}${numIn("ln-b-d","Distância de foco","3","0,05 a 10.000","m")}</div><p><button type="button" class="btn" data-ln-hyp>Focar na hiperfocal</button></p><div class="ln-co" id="ln-cb-o" role="status" aria-live="polite" aria-atomic="true"></div></article>
<article class="ln-cbox" id="ln-cc"><h3>Velocidade segura sem tripé</h3><p class="sub">Regra de 1 dividido pela distância focal equivalente, com o ganho da estabilização.</p><div class="ln-fr2">${numIn("ln-c-f","Distância focal real","50","1 a 2.000","mm")}${numIn("ln-c-s","Estabilização","0","0 a 8 stops","stops")}</div><label class="ln-ckb"><input type="checkbox" id="ln-c-h"> Sensor de alta resolução (40 MP ou mais): regra mais exigente</label><div class="ln-co" id="ln-cc-o" role="status" aria-live="polite" aria-atomic="true"></div></article>
<article class="ln-cbox" id="ln-cd"><h3>A lente serve na câmera?</h3><p class="sub">Diz se entra direto, se precisa de adaptador (e o que se perde) ou se não serve.</p>
${L.length?`<div class="ln-fld"><label for="ln-d-l">Lente do catálogo (opcional)</label><input id="ln-d-l" class="in" list="ln-dl-l" placeholder="Digite o nome da lente" autocomplete="off"></div><datalist id="ln-dl-l">${L.map(l=>`<option value="${H(lnome(l))}">`).join("")}</datalist>`:""}
<div class="ln-fctl"><label class="ln-sel"><span>Encaixe da lente</span><select id="ln-d-m" class="sl">${mounts.map(m=>`<option${m==="Canon EF"?" selected":""}>${H(m)}</option>`).join("")}</select></label><label class="ln-sel"><span>Cobertura da lente</span><select id="ln-d-v" class="sl">${covs.map(c=>`<option value="${H(c)}"${c==="full frame"?" selected":""}>${H(cobN(c))}</option>`).join("")}</select></label>
<label class="ln-sel"><span>Câmera</span><select id="ln-d-c" class="sl">${camOpts(mine0?"c:"+mine0.id:"")}<option value=""${mine0?"":" selected"}>Escolha uma câmera abaixo</option></select></label><label class="ln-sel"><span>Outra câmera do site</span><input id="ln-d-cc" class="in" list="ln-dl-c" placeholder="Digite o nome da câmera" autocomplete="off"></label></div>
<div class="ln-co" id="ln-cd-o" role="status" aria-live="polite" aria-atomic="true"></div></article></div>
<datalist id="ln-dl-c">${C.map(c=>`<option value="${H(camName(c))} (${c.y})">`).join("")}</datalist></div>`}
function calcA(){
 const s=csSensor(),f=readN("ln-a-f",LIM.f,"Distância focal","mm"),n=readN("ln-a-n",LIM.n,"Abertura","(f/)");
 if(!s)return eout("ln-ca-o",errs(["Escolha um sensor acima."]));
 const e=[f.err,n.err].filter(Boolean);if(e.length)return eout("ln-ca-o",errs(e));
 const v=fovOf(s.s,f.v),q=equivOf(s.s,f.v,n.v),cat=CATF[catPt(q.f35)].n.toLowerCase();
 eout("ln-ca-o",`<div class="ln-fovrow">${fovWedge(v.h,fovDeg(36,50))}<div><p class="ln-fnum"><b>${nx(v.h,1)}°</b> horizontal <span>·</span> <b>${nx(v.v,1)}°</b> vertical <span>·</span> <b>${nx(v.d,1)}°</b> diagonal</p><p>Equivale a <b>${nx(q.f35,0)} mm</b> no full frame (${cat}) e a abertura <b>f/${nx(q.n35,1)}</b> em profundidade de campo. Fator de corte ${nx(q.crop,2)}×.</p><p class="sub">Sensor: ${H(sensTxt({...s.s,nome:s.t}))}. Tracejado: 50 mm no full frame (39,6°).</p></div></div>`)}
function dofBar(r,d){
 const fin=isFinite(r.far),R=fin?Math.max(d*1.5,r.far*1.18):Math.max(d*2.4,r.near*3),x=m=>r1(Math.min(m,R)/R*296+2),n=x(r.near),fr=fin?x(r.far):298;
 return`<svg class="ln-dof" viewBox="0 0 300 44" role="img" aria-label="Barra de distâncias: nítido de ${fmtD(r.near)} até ${fmtD(r.far)}, foco em ${fmtD(d)}"><rect class="ln-d0" x="2" y="14" width="296" height="14" rx="3"/><rect class="ln-d1" x="${n}" y="14" width="${r1(Math.max(2,fr-n))}" height="14" rx="3"/><path class="ln-d2" d="M${x(d)} 8V34"/><circle class="ln-fc" cx="2" cy="21" r="3.5"/>${fin?"":`<path class="ln-d3" d="M290 21h-8m4-4 4 4-4 4"/>`}</svg>`}
function calcB(){
 const s=csSensor(),f=readN("ln-b-f",LIM.f,"Distância focal","mm"),n=readN("ln-b-n",LIM.n,"Abertura","(f/)"),d=readN("ln-b-d",LIM.d,"Distância de foco","m");
 if(!s)return eout("ln-cb-o",errs(["Escolha um sensor acima."]));
 const e=[f.err,n.err,d.err].filter(Boolean);if(e.length)return eout("ln-cb-o",errs(e));
 if(d.v*1000<=f.v)return eout("ln-cb-o",errs(["A distância de foco precisa ser maior que a distância focal."]));
 const r=dofOf(s.s,f.v,n.v,d.v);
 eout("ln-cb-o",`${dofBar(r,d.v)}<dl class="ln-dd"><div><dt>Mais perto nítido</dt><dd>${fmtD(r.near)}</dd></div><div><dt>Mais longe nítido</dt><dd>${fmtD(r.far)}</dd></div><div><dt>Profundidade total</dt><dd>${fmtD(r.total)}</dd></div><div><dt>Hiperfocal</dt><dd>${fmtD(r.hyper)}</dd></div></dl><p class="sub">Círculo de confusão de ${nx(r.coc,4)} mm (diagonal do sensor ÷ 1.500). ${r.inf?"Com o foco na hiperfocal ou além, tudo dali até o infinito fica nítido.":"Focando na hiperfocal, nítido de "+fmtD(r.hyper/2)+" ao infinito."}</p>`)}
function calcC(){
 const s=csSensor(),f=readN("ln-c-f",LIM.f,"Distância focal","mm"),st=readN("ln-c-s",LIM.st,"Estabilização","stops"),hi=qs("#ln-c-h")&&qs("#ln-c-h").checked;
 if(!s)return eout("ln-cc-o",errs(["Escolha um sensor acima."]));
 const e=[f.err,st.err].filter(Boolean);if(e.length)return eout("ln-cc-o",errs(e));
 const q=equivOf(s.s,f.v,0),t=safeShutter(q.f35,st.v,hi);
 eout("ln-cc-o",`<p class="ln-big"><b>${fmtShutter(t)}</b> <span>ou mais rápida</span></p><p>Velocidade padrão da câmera: <b>${stdShutter(t)}</b> ou mais rápida.</p><p class="sub">Conta: ${nx(f.v,0)} mm × ${nx(q.crop,2)} (fator de corte) = ${nx(q.f35,0)} mm equivalentes${hi?"; regra dobrada para sensor de alta resolução":""}${st.v>0?"; "+nx(st.v,1)+" stops de estabilização multiplicam o tempo por "+nx(Math.pow(2,st.v),1):""}. É um guia: mãos firmes e boa postura ganham mais um stop.</p>`)}
function calcD(){
 const m=qs("#ln-d-m").value,cv=qs("#ln-d-v").value;let key=qs("#ln-d-c").value;const c=key&&key[0]==="c"?B[key.slice(2)]:null;
 if(!c)return eout("ln-cd-o","<p class=\"sub\">Escolha uma câmera para ver o resultado.</p>");
 const ln=CAL.dl&&CAL.dl.encaixe===m&&CAL.dl.cobertura===cv?CAL.dl:{id:"calc",encaixe:m,cobertura:cv},fit=fitCalc(ln,c);
 const eq=CAL.dl&&ln===CAL.dl&&CAL.dl.$&&CAL.dl.$.f0!=null&&camSensor(c)?`<p class="sub">Nesta câmera, ${H(lnome(CAL.dl))} dá o enquadramento de ${nx(CAL.dl.$.f0*cropOf(camSensor(c)),0)}${CAL.dl.$.f1!==CAL.dl.$.f0?" a "+nx(CAL.dl.$.f1*cropOf(camSensor(c)),0):""} mm no full frame.</p>`:"";
 eout("ln-cd-o",`<div class="vd ${fit.c}"><b class="t">${H(fit.t)}</b><span class="sub">${H(m)} (lente, cobre ${H(cobN(cv))}) → ${H(camName(c))} (${H((c.mts||[]).join(" + "))})</span><ul>${fit.l.map(t=>`<li>${H(t)}</li>`).join("")}</ul></div>${eq}`)}
function calcAll(){if(!qs("#ln-ca"))return;const s=csSensor();const i=qs("#ln-cs-i");if(i)i.textContent=s?"Sensor escolhido: "+sensTxt({...s.s,nome:s.t})+" · fator de corte "+nx(cropOf(s.s),2)+"×.":"";calcA();calcB();calcC();calcD()}
RENDER.calc=p=>{p.innerHTML=calcHtml();CAL.dl=null;calcAll()};
const CAL={dl:null};
function pickCam(inp,sel,tag,id){
 const t=qs("#"+inp),c=camPick(0,inp),s=qs("#"+sel);if(!t.value.trim())return;
 if(!c){t.setCustomValidity("Câmera não encontrada");t.reportValidity();t.setCustomValidity("");return}
 let o=qs("#"+id);if(!o){o=document.createElement("option");o.id=id;s.prepend(o)}o.value="c:"+c.id;o.textContent="Câmera escolhida: "+camName(c);s.value=o.value;calcAll()}
document.addEventListener("input",e=>{const t=e.target;if(t&&t.closest&&t.closest("#ln-p-calc")&&(t.type==="text"||t.type==="checkbox"||t.type==="search")&&!/^ln-(cs-c|d-cc|d-l)$/.test(t.id))calcAll()});
document.addEventListener("change",e=>{const t=e.target;if(!t||!t.id||!t.closest("#ln-p-calc"))return;
 if(t.id==="ln-cs-c"){const c=camPick(0,"ln-cs-c"),s=c&&camSensor(c);if(!t.value.trim())return;if(!s){t.setCustomValidity("Câmera não encontrada ou sem tamanho de sensor");t.reportValidity();t.setCustomValidity("");return}
  const sel=qs("#ln-cs");let o=qs("#ln-cs-o");if(!o){o=document.createElement("option");o.id="ln-cs-o";sel.prepend(o)}o.value="c:"+c.id;o.textContent="Câmera escolhida: "+camName(c)+" · "+sensTxt(s);sel.value=o.value;calcAll()}
 else if(t.id==="ln-d-cc")pickCam("ln-d-cc","ln-d-c","c","ln-d-co");
 else if(t.id==="ln-d-l"){const l=L.find(x=>lnome(x)===t.value.trim());if(l){CAL.dl=l;const m=qs("#ln-d-m"),v=qs("#ln-d-v");if([...m.options].some(o=>o.value===l.encaixe))m.value=l.encaixe;if([...v.options].some(o=>o.value===l.cobertura))v.value=l.cobertura;calcAll()}}
 else if(t.id==="ln-d-m"||t.id==="ln-d-v"){if(CAL.dl&&(CAL.dl.encaixe!==qs("#ln-d-m").value||CAL.dl.cobertura!==qs("#ln-d-v").value)){CAL.dl=null;const i=qs("#ln-d-l");if(i)i.value=""}calcAll()}
 else calcAll()});
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-ln-hyp]");if(!b)return;
 const s=csSensor(),f=readN("ln-b-f",LIM.f,"","mm"),n=readN("ln-b-n",LIM.n,"","");if(!s||f.err||n.err)return;
 const h=hyperOf(s.s,f.v,n.v)/1000,k=h<10?100:10;qs("#ln-b-d").value=nx(Math.min(Math.ceil(h*k)/k,LIM.d[1]),h<10?2:1);calcAll()});   /* arredonda para cima: foco na hiperfocal ou um pouco além */

/* ---------- 9. casca da aba (subabas), eventos e inicialização ---------- */
const LN0=new URLSearchParams(location.hash.slice(1));      /* o link como chegou: o mapa limpa o endereço ao abrir, então guardamos antes */
let built=false,booted=false;
const subs=()=>SUBS.filter(k=>RENDER[k]);
function applyParsed(p){ST.f=p.f;ST.ord=p.ord;ST.dir=p.dir;ST.mk=p.mk;ST.sub=p.sub;ST.l=p.l;ST.n=PAGE}
function boot(init){
 if(booted)return;booted=true;setData(DADOS.lentes);buildOpts();
 if(init&&(LN0.get("t")||window.PAGINA)==="lens")applyParsed(lnParse(LN0))}
function shellHtml(){
 return`<div class="ln-root" id="ln"><svg class="ln-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><linearGradient id="ln-gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient></defs></svg>
<div class="ln-hd"><h2>Lentes</h2><p class="sub" id="ln-sub"></p></div>
<div class="ln-tabs" id="ln-tabs" role="tablist" aria-label="Seções da aba Lentes">${subs().map(k=>`<button type="button" role="tab" class="ln-tab" id="ln-t-${k}" data-ln-sub="${k}" aria-controls="ln-p-${k}" aria-selected="false" tabindex="-1"><span class="ln-tl">${SUBN[k][0]}</span><span class="ln-ts">${SUBN[k][1]}</span></button>`).join("")}</div>
${subs().map(k=>`<div class="ln-pn" id="ln-p-${k}" role="tabpanel" aria-labelledby="ln-t-${k}" tabindex="0" hidden></div>`).join("")}</div>`}
function showSub(k,push){
 const ss=subs();if(!ss.includes(k))k=ss.includes(defSub())?defSub():ss[0];ST.sub=k;
 qa(".ln-tab").forEach(b=>{const on=b.dataset.lnSub===k;b.setAttribute("aria-selected",on?"true":"false");b.tabIndex=on?0:-1});
 qa(".ln-pn").forEach(p=>{p.hidden=p.id!=="ln-p-"+k});
 const p=qs("#ln-p-"+k);if(!p.dataset.done){p.dataset.done="1";RENDER[k](p)}
 qs("#ln-sub").textContent=L.length?L.length+" "+(L.length===1?"lente catalogada":"lentes catalogadas")+", com fichas, preços de usada, guia de escolha e calculadoras.":"Catálogo em preparação. A ferramenta de encaixes e adaptadores já funciona.";
 if(k==="cat")refresh(push);else lnSync(!!push)}
function lnTab(){
 ENT=true;boot(true);
 const host=qs("#lens");if(!built){built=true;host.setAttribute("aria-label","Lentes");host.innerHTML=shellHtml()}
 showSub(ST.sub||defSub());
 if(ST.l){if(LI[ST.l]&&HOOK.open)HOOK.open(ST.l,null,true);else{ST.l=null}}
 queueMicrotask(()=>{ENT=false;lnSync(false)})}
function resetPanels(){qa(".ln-pn").forEach(p=>{delete p.dataset.done;p.innerHTML=""})}
function lnFor(c){
 boot(false);if(!c||!L.length)return false;
 const ms=(c.mts||[]).filter(m=>L.some(l=>l.encaixe===m)),f=F0();f.cam=c.id;if(ms.length)f.enc=ms;else f.cad=1;
 ST.f=f;ST.sub="cat";ST.l=null;ST.n=PAGE;ST.ord="focal";ST.dir=1;window.tab("lens");return true}
RENDER.cat=p=>{p.innerHTML=catHtml()};
RENDER.enc=p=>{p.innerHTML='<div class="ln-enc"></div>';lensR(p.firstChild)};

/* eventos (um só ouvinte no documento; as fichas abertas na janela também usam) */
document.addEventListener("click",e=>{
 const t=e.target;if(!t||!t.closest)return;let b;
 if(b=t.closest("[data-ln-open]")){e.preventDefault();if(HOOK.open)HOOK.open(b.dataset.lnOpen,b);return}
 if(!t.closest("#lens"))return;
 if(b=t.closest(".ln-chip[data-fk]")){toggleF(b.dataset.fk,b.dataset.fv);return}
 if(b=t.closest("[data-ln-sub]")){if(b.dataset.lnSub!==ST.sub){showSub(b.dataset.lnSub,true);const tb=qs("#ln-t-"+ST.sub);if(tb&&b.classList.contains("ln-tab"))tb.focus()}return}
 if(t.closest("#ln-min")){ST.f.min=ST.f.min?0:1;ST.n=PAGE;refresh();return}
 if(t.closest("#ln-dir")){ST.dir=-ST.dir;refresh();return}
 if(t.closest("[data-ln-clear]")){clearF();return}
 if(b=t.closest("[data-ln-rm]")){const k=b.dataset.lnRm,v=b.dataset.v,f=ST.f;
  if(k==="q"){f.q="";const q=qs("#ln-q");if(q)q.value=""}else if(k==="min")f.min=0;else if(FD[k].m){const x=FD[k].num?Number(v):v,i=f[k].indexOf(x);if(i>=0)f[k].splice(i,1)}else f[k]=OFFV(k);
  ST.n=PAGE;refresh();return}
 if(t.closest("[data-ln-more]")){const old=ST.n;ST.n+=PAGE;renderList();lnSync(false);const nx1=qa(".ln-li .ln-open")[old];if(nx1)nx1.focus({preventScroll:false});return}
 if(t.closest("[data-ln-cad]")){const f=ST.f,c=B[f.cam];if(!c)return;f.cad=f.cad?0:1;f.enc=f.cad?[]:(c.mts||[]).filter(m=>L.some(l=>l.encaixe===m));ST.n=PAGE;refresh();return}
 if(t.closest("#ln-ftog")){const o=qs("#ln-cat").classList.toggle("fo");qs("#ln-ftog").setAttribute("aria-expanded",o?"true":"false");return}
 if(t.closest("[data-ln-fclose]")){qs("#ln-cat").classList.remove("fo");qs("#ln-ftog").setAttribute("aria-expanded","false");qs("#ln-ftog").focus();return}
});
let qT=0;
document.addEventListener("input",e=>{const t=e.target;if(t&&t.id==="ln-q"){clearTimeout(qT);qT=setTimeout(()=>{ST.f.q=t.value.slice(0,80);ST.n=PAGE;refresh()},140)}});
document.addEventListener("change",e=>{const t=e.target;if(!t||!t.id)return;if(t.id==="ln-ord"&&ORD[t.value]){ST.ord=t.value;ST.dir=t.value==="ano"?-1:1;ST.n=PAGE;refresh()}
 else if(t.id==="ln-mk"&&BANDS[t.value]){ST.mk=t.value;const f=ST.f;if(f.preco>=0)f.preco=-1;ST.n=PAGE;refresh()}});
document.addEventListener("keydown",e=>{
 const t=e.target;if(!t||!t.classList||!t.classList.contains("ln-tab"))return;
 const tabs=qa(".ln-tab"),i=tabs.indexOf(t);let j=-1;
 if(e.key==="ArrowRight")j=(i+1)%tabs.length;else if(e.key==="ArrowLeft")j=(i-1+tabs.length)%tabs.length;else if(e.key==="Home")j=0;else if(e.key==="End")j=tabs.length-1;
 if(j>=0){e.preventDefault();tabs[j].focus();tabs[j].click()}});
addEventListener("popstate",()=>{
 if(!built||window.__ct!=="lens"||(window.mesmoEnd?mesmoEnd(LAST):location.hash===LAST))return;const q=new URLSearchParams(location.hash.slice(1));if((window.tAtual?tAtual():q.get("t"))!=="lens")return;
 applyParsed(lnParse(q));LAST="#"+window.enc();showSub(ST.sub||defSub());
 if(ST.l&&LI[ST.l]&&HOOK.open)HOOK.open(ST.l,null,true);else if(!ST.l&&HOOK.close)HOOK.close()});
window.lnTab=lnTab;window.lnFor=lnFor;
window.LN={state:ST,setData:a=>{setData(a);buildOpts();ST.f=F0();ST.n=PAGE;ST.l=null;if(built){resetPanels();showSub(ST.sub||defSub())}},ids:()=>L.map(l=>l.id),count:()=>L.length,fitOf,priceOf,artSvg,catsOf,camSensor,sensors,
 calc:{fovDeg,fovOf,cropOf,equivOf,cocOf,hyperOf,dofOf,safeShutter,parseNum,fmtShutter,stdShutter,catPt},get:id=>LI[id],open:id=>HOOK.open&&HOOK.open(id),RENDER,HOOK};
})();
