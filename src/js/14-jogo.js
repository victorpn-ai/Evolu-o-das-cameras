/* ===== Fotografar · 3/5 · o jogo: visor, controles, disparo, pontuação, galeria "Rolo" =====
   Usa window.CENAS (motor) e JG.cam (14-jogo-2). Estilos: src/css/jogo.css. Design: docs/JOGO-DESIGN.md */
(function(){
"use strict";
const JG=window.JG,U=JG.u,E=JG.esc,ES=U.ES,clamp=U.clamp,vir=U.vir;
const $$=(s,r)=>(r||document).querySelector(s),qa=(s,r)=>[...(r||document).querySelectorAll(s)];
const root=()=>$$("#jogo");
const RM=matchMedia("(prefers-reduced-motion: reduce)");
const say=(m,a)=>{try{window.toast(m,a)}catch(e){}};

/* ---------- progresso (localStorage, validado) ---------- */
let PR={v:1,m:{},b:{},n:0,cams:[],som:1,grade:0,rolo:[]};
(function(){const j=JG.ler(JG.KEY);if(!j||typeof j!=="object")return;
 if(j.m&&typeof j.m==="object")Object.keys(j.m).forEach(k=>{if(/^[a-z0-9]{2,8}$/.test(k))PR.m[k]=U.num(j.m[k],0,3,0)|0});
 if(j.b&&typeof j.b==="object")Object.keys(j.b).forEach(k=>{if(/^[a-z0-9-]{2,24}$/.test(k))PR.b[k]=1});
 PR.n=U.num(j.n,0,1e6,0)|0;PR.cams=(Array.isArray(j.cams)?j.cams:[]).filter(x=>typeof x==="string"&&B[x]).slice(0,60);
 PR.som=j.som===0?0:1;PR.grade=j.grade?1:0})();
const ALB=(()=>{const a=JG.ler(JG.KALB);return(Array.isArray(a)?a:[]).filter(x=>x&&typeof x==="object"&&typeof x.th==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(x.th)&&B[x.cam]&&x.o&&typeof x.o==="object").slice(0,30)})();
function salvaPR(){PR.rolo=[];JG.gravar(JG.KEY,{v:1,m:PR.m,b:PR.b,n:PR.n,cams:PR.cams,som:PR.som,grade:PR.grade});avisoMem()}
function salvaAlb(){let ok=JG.gravar(JG.KALB,ALB);while(!ok&&ALB.length>1){ALB.pop();ok=JG.gravar(JG.KALB,ALB)}avisoMem();return ok}
function avisoMem(){const e=$$("#jg-mem");if(e)e.hidden=!JG.arm.mem}

/* ---------- missões: 3 estrelas cumulativas, cada meta mostra valor × limite ---------- */
const abs=Math.abs;
const CR={
 ex:t=>({r:"Exposição certa",f:(m)=>({ok:abs(m.expo)<=t,v:"erro de "+U.n1(abs(m.expo))+" passo (máx. "+U.n1(t)+")"})}),
 nit:n=>({r:"Alvo nítido e no quadro",f:m=>({ok:m.alvo.noQuadro&&m.alvo.nitido>=n,v:m.alvo.noQuadro?"nitidez "+Math.round(m.alvo.nitido*100)+"% (mín. "+Math.round(n*100)+"%)":"o alvo saiu do quadro"})}),
 fmin:p=>({r:"Fundo bem desfocado",f:m=>({ok:m.fundo.desfoquePx>=p,v:U.n1(m.fundo.desfoquePx)+" px (mín. "+p+")"})}),
 fmax:p=>({r:"Fundo também nítido",f:m=>({ok:m.fundo.desfoquePx<=p,v:U.n1(m.fundo.desfoquePx)+" px (máx. "+p+")"})}),
 mov:p=>({r:"Movimento congelado",f:m=>({ok:m.borraMovPx<=p,v:"borrão de "+U.n1(m.borraMovPx)+" px (máx. "+p+")"})}),
 movmin:p=>({r:"Borrão de movimento (de propósito)",f:m=>({ok:m.borraMovPx>=p,v:"borrão de "+U.n1(m.borraMovPx)+" px (mín. "+p+")"})}),
 rui:p=>({r:"Pouco ruído",f:m=>({ok:m.ruido<=p,v:"ruído "+Math.round(m.ruido*100)+"% (máx. "+Math.round(p*100)+"%)"})}),
 tre:p=>({r:"Sem tremor",f:m=>({ok:m.borraTremorPx<=p,v:"tremor "+U.n1(m.borraTremorPx)+" px (máx. "+p+")"})}),
 fov:(a,b)=>({r:a>0?"Grande-angular":"Teleobjetiva",f:m=>({ok:m.fovH>=a&&m.fovH<=b,v:"campo de visão "+Math.round(m.fovH)+"° ("+(a>0?"mín. "+a:"máx. "+b)+"°)"})}),
 chei:(a,b)=>({r:"Enquadramento do alvo",f:m=>({ok:m.alvo.noQuadro&&m.alvo.cheio>=a&&m.alvo.cheio<=b,v:"ocupa "+Math.round(m.alvo.cheio*100)+"% da altura (entre "+Math.round(a*100)+" e "+Math.round(b*100)+"%)"})}),
 clip:(a,b)=>({r:"Luzes e sombras preservadas",f:m=>({ok:m.clipAlto<=a&&m.clipBaixo<=b,v:"estourado "+Math.round(m.clipAlto*100)+"%, chapado "+Math.round(m.clipBaixo*100)+"%"})}),
 tmin:s=>({r:"Tempo longo",f:(m,o)=>({ok:o.t>=s,v:"tempo "+U.fT(o.t)+" (mín. "+U.fT(s)+")"})}),
 tmax:s=>({r:"Tempo curto o bastante",f:(m,o)=>({ok:o.t<=s,v:"tempo "+U.fT(o.t)+" (máx. "+U.fT(s)+")"})}),
 tri:()=>({r:"Com tripé",f:(m,o,x)=>({ok:!!x.tripe,v:x.tripe?"tripé ligado":"sem tripé"})})};
const MIS=[
 {id:"pai1",c:"paisagem",t:"Do primeiro plano ao infinito",p:"Rocha e montanha nítidas ao mesmo tempo: foque na distância hiperfocal e feche a abertura.",d:"Abertura f/8 a f/16 e foco por volta de 2 a 4 m.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmax(1.5)],[CR.fov(55,180),CR.rui(.35),CR.tre(1.2)]]},
 {id:"pai2",c:"paisagem",t:"Só a rocha",p:"Isole o primeiro plano: a montanha deve ficar macia.",d:"Abertura grande, focal longa e foco na rocha.",e:"Pede sensor médio ou grande.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmin(5)],[CR.fmin(12)]]},
 {id:"pai3",c:"paisagem",v:"pordosol",t:"Pôr do sol sem queimar",p:"Preserve luzes e sombras no fim da tarde.",d:"ISO baixo e tripé deixam a foto limpa.",s:[[CR.ex(1)],[CR.clip(.06,.18)],[CR.rui(.3),CR.tre(1)]]},
 {id:"urb1",c:"urbana",t:"A rua inteira",p:"Mostre a rua toda, tudo nítido.",d:"Grande-angular e abertura média.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmax(2)],[CR.fov(60,180)]]},
 {id:"urb2",c:"urbana",t:"O letreiro",p:"O letreiro legível e grande no quadro, fundo suave.",d:"Aproxime com o zoom e use abertura mais aberta.",s:[[CR.ex(1)],[CR.nit(.9),CR.chei(.25,.9)],[CR.fmin(6)]]},
 {id:"urb3",c:"urbana",t:"Rua achatada pela tele",p:"Teleobjetiva comprime as distâncias.",d:"Zoom no máximo e tempo curto contra o tremor.",s:[[CR.ex(1)],[CR.nit(.9),CR.fov(0,15)],[CR.fov(0,8),CR.tre(1.2)]]},
 {id:"ret1",c:"retrato",t:"Separe do fundo",p:"Olhos nítidos, fundo borrado.",d:"85 mm ou mais, abertura bem aberta, foco na pessoa.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmin(10)],[CR.fmin(25),CR.chei(.4,.95),CR.ex(.7)]]},
 {id:"ret2",c:"retrato",t:"Bokeh das luzes",p:"Transforme o fundo em manchas macias.",d:"A lente mais aberta que tiver e tele.",e:"Pede sensor grande e lente f/2 ou mais aberta.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmin(20)],[CR.fmin(40),CR.chei(.3,.95)]]},
 {id:"ret3",c:"retrato",t:"Retrato ambiental",p:"Pessoa e lugar nítidos, contando a história.",d:"Grande-angular e abertura média.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmax(5)],[CR.fov(45,180),CR.chei(.4,1)]]},
 {id:"mov1",c:"movimento",t:"Congele o ciclista",p:"Nenhum borrão: o ciclista parado no ar.",d:"Tempo de 1/1000 ou menos; compense com abertura ou ISO.",s:[[CR.ex(1)],[CR.nit(.5),CR.mov(1.5)],[CR.mov(1),CR.nit(.9),CR.rui(.45)]]},
 {id:"mov2",c:"movimento",t:"Panorâmica",p:"Ciclista nítido, fundo riscado: acompanhe o ciclista.",d:"Ligue 'Acompanhar', tempo lento (1/30), mão livre.",s:[[CR.ex(1)],[CR.nit(.5),CR.mov(4),CR.tmin(1/125)],[CR.tmin(1/60),CR.tmax(1/8),CR.mov(3)]]},
 {id:"mov3",c:"movimento",t:"Fantasma de longa exposição",p:"Fundo parado e nítido, ciclista como um rastro.",d:"Tripé e tempo longo.",s:[[CR.ex(1)],[CR.movmin(12),CR.tre(1)],[CR.movmin(25),CR.tri()]]},
 {id:"not1",c:"noturna",t:"Rua à noite, sem tripé",p:"Foto clara e sem tremor na mão.",d:"Abertura máxima, ISO alto, tempo seguro.",s:[[CR.ex(1)],[CR.tre(1.5)],[CR.rui(.45)]]},
 {id:"not2",c:"noturna",t:"Rastros de luz",p:"Tempo longo no tripé.",d:"Tripé, 2 s ou mais, ISO baixo.",s:[[CR.ex(1)],[CR.tmin(2),CR.tri(),CR.tre(.5)],[CR.rui(.25)]]},
 {id:"not3",c:"noturna",t:"Neon em bokeh",p:"Luzes do fundo viram discos macios.",d:"Abertura máxima e tele.",e:"Lente luminosa ajuda muito.",s:[[CR.ex(1)],[CR.nit(.8),CR.fmin(8)],[CR.rui(.5),CR.tre(1.5)]]}];
function avalia(mi,m,o,x){const it=[];let est=0,vivo=true;
 mi.s.forEach((cs,i)=>{let ok=true;cs.forEach(c=>{const r=c.f(m,o,x);it.push({e:i+1,r:c.r,ok:r.ok,v:r.v});if(!r.ok)ok=false});if(vivo&&ok)est=i+1;else vivo=false});
 return{est,it}}
/* "porquê": até 3 frases sobre os números mais marcantes */
function porque(m,o,x){const L=[],f=U.fN(o.f),t=U.fT(o.t);
 if(m.expo>1)L.push("Superexposta em "+U.fEv(m.expo)+": feche a abertura, use tempo mais curto ou ISO menor.");
 else if(m.expo<-1)L.push("Subexposta em "+U.fEv(m.expo)+": abra a abertura, use tempo mais longo ou ISO maior (o fotômetro ajuda).");
 else L.push("Exposição boa ("+U.fEv(m.expo)+").");
 if(m.fundo.desfoquePx>=15)L.push("O fundo ficou bem desfocado ("+Math.round(m.fundo.desfoquePx)+" px) porque a abertura "+f+" com "+U.fMm(o.focal)+" dá pouca profundidade de campo.");
 else if(m.fundo.desfoquePx<2)L.push("O fundo ficou nítido: abertura "+f+" e focal curta dão muita profundidade de campo.");
 if(m.borraMovPx>3)L.push("O alvo borrou ("+U.n1(m.borraMovPx)+" px): com "+t+" s ele andou durante a exposição.");
 else if(m.borraTremorPx>1.5)L.push("Tremor de mão ("+U.n1(m.borraTremorPx)+" px): com "+U.fMm(o.focal)+" o tempo seguro seria perto de 1/"+Math.round(o.focal*x.crop)+" s, ou use tripé.");
 else if(m.ruido>.5)L.push("Ruído alto: ISO "+o.iso+" num sensor "+(x.crop>2?"pequeno":"destes")+" aparece nas sombras.");
 else if(m.alvo.nitido<.7&&m.alvo.noQuadro)L.push("O alvo está fora de foco: ajuste a distância de foco (alvo a "+U.fD(m.alvo.dist)+").");
 return L.slice(0,3)}
const SELOS=[
 ["daguerre","Daguerre","Primeira foto: Daguerre divulgou o primeiro processo fotográfico prático, em 1839.",x=>PR.n>=1],
 ["adams","Ansel Adams · f/64","3 estrelas em 'Do primeiro plano ao infinito': tudo nítido, como o Grupo f/64.",x=>PR.m.pai1===3],
 ["cartier","Cartier-Bresson","3 estrelas congelando o ciclista: o instante decisivo.",x=>PR.m.mov1===3],
 ["brassai","Brassaï","3 estrelas nos rastros de luz: a noite com longa exposição.",x=>PR.m.not2===3],
 ["karsh","Karsh","3 estrelas no retrato com fundo separado.",x=>PR.m.ret1===3],
 ["eastman","Eastman","Primeiro rolo revelado: 'você aperta o botão, nós fazemos o resto'.",x=>!!PR.b.eastman&&false],
 ["dez","Dez disparos","Dez fotos tiradas.",x=>PR.n>=10],
 ["coleciona","Colecionador","Fotografou com 3 câmeras diferentes.",x=>PR.cams.length>=3]];
function checaSelos(ev){SELOS.forEach(s=>{if(!PR.b[s[0]]&&(s[0]==="eastman"?ev==="rolo":s[3]())){PR.b[s[0]]=1;say("Novo selo: "+s[1])}})}

/* ---------- estado do estúdio ---------- */
const S={camId:null,P:null,lentes:[],L:null,focal:50,f:2.8,t:1/125,iso:400,foco:3,mira:{x:0,y:0},tripe:0,tripeBusy:0,cena:"retrato",varId:"",grade:0,mis:null,ec:0,
 filmIso:400,cor:true,pend:[],view:"estudio",last:null,prev:null,anim:!RM.matches,tempo:0,pan:0,sel:[],m:null,busy:false,dirty:true,ladders:{}};
const cenaObj=()=>CENAS.cena(S.cena);
const evCena=()=>{const c=cenaObj(),v=(c.variantes||[]).find(x=>x.id===S.varId);return v?v.ev:c.ev};
function escadas(){const P=S.P,L=S.L,Nopen=L.abAt(S.focal);
 const ab=E.AB.filter(v=>v>Nopen*1.03&&v<=L.abMin*1.02);ab.push(Math.round(Nopen*10)/10);
 if(L.travaAb)ab.splice(0,ab.length,Math.round(Nopen*10)/10);
 const t=E.TEMPOS.filter(v=>v>=P.tRapido*.98&&v<=P.tLento*1.02);
 const iso=P.filme?[S.filmIso]:P.isoDig;
 S.ladders={ab,t,iso}}
const snap=(arr,v)=>arr[U.maisPerto(arr,v)];
function autoExp(){const P=S.P;
 if(P.modo==="manual")return;
 if(P.modo==="fixo"){S.f=Math.round(S.L.abMax*10)/10;S.t=P.tRapido;return}
 const r=JG.cam.ae(P,S.L,S.focal,evCena(),(P.filme?S.filmIso:S.iso),P.modo==="av"?{pref:"av",f:S.f,ec:S.ec}:{pref:"prog",ec:S.ec});
 S.f=r.f;S.t=r.t}
/* ponto de partida razoável no modo manual: usa o medidor (como se fosse o programa automático), uma vez só */
function expInicial(){const P=S.P;if(!P||P.modo!=="manual")return;
 try{const noite=S.cena==="noturna";
  if(!P.filme&&!noite)S.iso=snap(S.ladders.iso,100);
  const f0=snap(S.ladders.ab,noite?S.L.abAt(S.focal):Math.max(S.L.abAt(S.focal),5.6));
  const r=JG.cam.ae(P,S.L,S.focal,evCena(),P.filme?S.filmIso:S.iso,{pref:"av",f:f0,ec:0});
  if(r&&r.f>0&&r.t>0){S.f=snap(S.ladders.ab,r.f);S.t=snap(S.ladders.t,r.t)}}catch(e){}}
function setCam(id,keepScene){
 const c=B[id];if(!c)return;const P=JG.cam.perfil(c);if(!P){return}
 S.camId=id;S.P=P;const l=JG.cam.lentesDe(P);
 S.lentes=P.fixa?l:[].concat(l.catalogo,l.genericas);
 S.L=P.fixa?l[0]:JG.cam.lentePadrao(S.lentes,P);
 S.focal=S.L.pontos?S.L.pontos[0]:clamp(50/(P.sn.crop||1),S.L.fmin,S.L.fmax);
 if(P.filme){S.filmIso=snap(P.isoFilm,400);S.cor=true;S.pend=[]}
 S.iso=P.filme?S.filmIso:snap(P.isoDig,400);
 S.tripe=0;S.f=S.L.abAt(S.focal);S.t=1/125;escadas();
 S.f=snap(S.ladders.ab,Math.max(S.f,4));S.t=snap(S.ladders.t,1/125);
 S.foco=P.focoFixo||3;expInicial();autoExp();S.dirty=true}
function mudaLente(L,focal){S.L=L;S.focal=focal!=null?focal:(L.pontos?L.pontos[0]:clamp(S.focal,L.fmin,L.fmax));escadas();S.f=snap(S.ladders.ab,S.f);autoExp();S.dirty=true}

/* ---------- parâmetros para o motor ---------- */
const semente=()=>1234;
function params(q,tempo){const P=S.P,L=S.L;const is=(L.is||0)+P.corpoIS;
 const o={cena:S.cena,variante:S.varId||undefined,sensor:P.sn,focal:S.focal,f:S.f,t:S.t,iso:P.filme?S.filmIso:S.iso,foco:S.foco,mira:{x:S.mira.x,y:S.mira.y},
  tremor:S.tripe?0:1/Math.pow(2,is*.75),pan:S.pan,tempo:tempo==null?S.tempo:tempo,semente:semente(),vinheta:L.vinheta,nitidez:L.nitidez,lamelas:L.lamelas,qualidade:q};
 if(P.filme)o.filme={iso:S.filmIso,cor:S.cor,grao:1};return o}
const extra=()=>({crop:S.P.sn.crop||1,tripe:S.tripe});

/* ---------- montagem da tela ---------- */
const IC={sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 010 6"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>'};
const ic=k=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>';
function dial(id,lb,dica){return'<div class="jg-dial" data-dial="'+id+'" role="group" aria-label="'+lb+'"><span class="jg-dl" title="'+ES(dica)+'">'+lb+'</span><button type="button" class="jg-st" data-d="'+id+'" data-s="-1" aria-label="'+lb+': menos luz">‹</button><output id="jg-o-'+id+'" aria-live="off"></output><button type="button" class="jg-st" data-d="'+id+'" data-s="1" aria-label="'+lb+': mais luz">›</button></div>'}
function mount(){
 const el=root();if(!el||el.dataset.m)return;el.dataset.m="1";
 if(!window.CENAS){el.innerHTML='<div class="gw jg"><h2>Fotografar</h2><p class="sub">O motor de cenas ainda não está nesta versão do site.</p></div>';return}
 const my=[...MY].filter(i=>B[i]);
 el.innerHTML='<div class="gw jg"><h2>Fotografar</h2><p class="sub">Escolha a câmera, olhe pelo visor, ajuste a luz e dispare. A cada foto você vê o porquê do resultado.</p>'+
 '<div class="jg-modos" role="tablist" aria-label="Modos">'+[["livre","Livre"],["missoes","Missões"],["rolo","Rolo"]].map((x,i)=>'<button type="button" role="tab" id="jg-t-'+x[0]+'" data-modo="'+x[0]+'" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'">'+x[1]+'</button>').join("")+'</div>'+
 '<p class="sub" id="jg-mem" hidden>Este navegador não deixa salvar: o progresso vale só até fechar a página.</p>'+
 '<div id="jg-estudio"><div class="jg-pauta" id="jg-pauta" hidden></div><div class="jg-main"><div class="jg-stage"><div class="jg-cam" id="jg-cam"><div class="jg-vf" id="jg-vf" tabindex="0" role="group" aria-label="Visor da câmera. Setas movem o enquadramento. Espaço dispara."><canvas id="jg-cv" width="480" height="320"></canvas><div class="jg-grade" id="jg-grade"></div><div class="jg-foco" id="jg-foco"></div><div class="jg-hud" id="jg-hud"></div><div class="jg-tre" id="jg-tre" hidden>Tremor!</div><div class="jg-black" id="jg-black"></div></div>'+
 '<div class="jg-meter" id="jg-meter" role="meter" aria-label="Fotômetro" aria-valuemin="-3" aria-valuemax="3"><span class="jg-ticks"></span><i id="jg-agulha"></i></div>'+
 '<div class="jg-rule" id="jg-rule"><div class="jg-dof" id="jg-dof"></div><i class="jg-mk a" id="jg-mka" title="Alvo"></i><i class="jg-mk b" id="jg-mkb" title="Fundo"></i><input type="range" id="jg-foco-r" min="0" max="1000" step="1" aria-label="Distância de foco"></div><p class="sub jg-fov" id="jg-fov"></p></div>'+
 '<div class="jg-rev" id="jg-rev" hidden></div></div>'+
 '<div class="jg-ctl"><div class="jg-row"><label class="jg-f">Câmera<input class="in" id="jg-cam-i" list="jg-cam-l" autocomplete="off" aria-label="Câmera"></label><datalist id="jg-cam-l">'+C_LIST()+'</datalist></div><div class="tch" id="jg-minhas">'+my.map(i=>'<button type="button" class="qc" data-cam="'+i+'">★ '+ES(B[i].n)+'</button>').join("")+'</div>'+
 '<div class="jg-row"><label class="jg-f">Lente<select class="sl" id="jg-lente" aria-label="Lente"></select></label></div>'+
 '<div class="jg-row"><label class="jg-f">Cena<select class="sl" id="jg-cena" aria-label="Cena">'+CENAS.lista.map(c=>'<option value="'+ES(c.id)+'">'+ES(c.nome)+'</option>').join("")+'</select></label><label class="jg-f" id="jg-varw">Variante<select class="sl" id="jg-var" aria-label="Variante da cena"></select></label></div>'+
 '<label class="jg-f">Zoom <output id="jg-o-focal"></output><input type="range" id="jg-zoom" min="0" max="1000" aria-label="Distância focal (anel de zoom)"></label><div class="tch" id="jg-eqs"></div>'+
 dial("ab","Abertura","f menor = mais luz e fundo mais desfocado")+dial("t","Tempo","tempo longo = mais luz, mas borra movimento e tremor")+dial("iso","ISO","ISO alto = mais luz, mais ruído")+
 '<div class="jg-row" id="jg-filmw" hidden><label class="jg-f">Filme<select class="sl" id="jg-filme" aria-label="ISO do filme"></select></label><label class="ck"><input type="checkbox" id="jg-cor" checked> Cor</label></div>'+
 '<div class="tch" id="jg-focop"></div>'+
 '<div class="tch"><button type="button" class="btn" id="jg-tri" aria-pressed="false">Tripé</button><button type="button" class="btn" id="jg-grd" aria-pressed="false">Grade</button><button type="button" class="btn" id="jg-pan" aria-pressed="false">Acompanhar</button><button type="button" class="btn" id="jg-som" aria-pressed="true">Som</button><button type="button" class="btn" id="jg-cen">Enquadrar alvo</button></div>'+
 '<p class="sub" id="jg-nota"></p><button type="button" class="btn p jg-shut" id="jg-shut">Disparar</button><p class="jg-rolo" id="jg-rolo-st" hidden></p>'+
 '<details class="jg-atal"><summary>Atalhos do teclado</summary><p class="sub">Setas: enquadrar · A: abertura · T: tempo · I: ISO · F: foco · + e −: zoom · (Shift inverte) · Espaço ou Enter: disparar · G: grade · E: tripé · M: mudo. Limites de tempo e ISO são típicos da categoria e da época da câmera, não as especificações do modelo.</summary></details></div></div></div>'+
 '<div id="jg-miss" hidden></div><div id="jg-galeria" hidden></div><div id="jg-live" class="sr" aria-live="polite"></div></div>';
 ligar();setCam(PICK_DEFAULT());ui();renderMis();avisoMem();loop()}
function C_LIST(){return C.map(c=>'<option value="'+ES(qn(c)+" ("+c.y+")")+'">').join("")}
function PICK_DEFAULT(){const i=["40d","e3000n","ss80"].concat([...MY]).find(x=>B[x]);return i||C[0].id}

/* ---------- interface: atualizar valores ---------- */
function ui(){
 const P=S.P,L=S.L;if(!P)return;
 $$("#jg-cam-i").value=qn(P.c)+" ("+P.c.y+")";
 const sel=$$("#jg-lente");
 const grp=(t,a)=>a.length?'<optgroup label="'+t+'">'+a.map(x=>'<option value="'+S.lentes.indexOf(x)+'">'+ES(x.nome)+(x.adaptada?" (adaptador)":"")+'</option>').join("")+'</optgroup>':"";
 if(P.fixa)sel.innerHTML='<option value="0">'+ES(L.nome)+'</option>';
 else sel.innerHTML=grp("Catálogo do site",S.lentes.filter(x=>x.origem==="catalogo"))+grp("Genéricas (didáticas)",S.lentes.filter(x=>x.origem==="generica"));
 sel.value=String(S.lentes.indexOf(L));sel.disabled=P.fixa;
 $$("#jg-cena").value=S.cena;
 const vs=cenaObj().variantes||[];$$("#jg-varw").hidden=!vs.length;$$("#jg-var").innerHTML=vs.map(v=>'<option value="'+ES(v.id)+'">'+ES(v.nome)+'</option>').join("");if(vs.length){if(!vs.some(v=>v.id===S.varId))S.varId=vs[0].id;$$("#jg-var").value=S.varId}else S.varId="";
 $$("#jg-cena").disabled=!!S.mis;$$("#jg-var").disabled=!!S.mis;
 const z=$$("#jg-zoom");z.disabled=L.fmin===L.fmax;z.value=String(Math.round(1000*Math.log(S.focal/L.fmin)/Math.max(1e-9,Math.log(L.fmax/L.fmin))||0));
 if(L.pontos){z.max=1;z.step=1;z.value=Math.abs(S.focal-L.pontos[0])<Math.abs(S.focal-L.pontos[1])?0:1}else{z.max=1000;z.step=1}
 $$("#jg-o-focal").textContent=U.fMm(S.focal)+" (equiv. "+Math.round(S.focal*(P.sn.crop||1))+" mm)";
 $$("#jg-eqs").innerHTML=!P.fixa?[24,35,50,85,135,200].map(e=>'<button type="button" class="qc" data-eq="'+e+'">'+e+'</button>').join(""):L.pontos?L.pontos.map((x,i)=>'<button type="button" class="qc" data-pt="'+i+'">'+Math.round(x)+' mm</button>').join(""):"";
 const man=P.modo==="manual";
 const set=(id,txt,dis)=>{const o=$$("#jg-o-"+id);o.textContent=txt;qa('[data-d="'+id+'"]').forEach(b=>b.disabled=dis)};
 set("ab",U.fN(S.f),!(man||P.modo==="av")||S.ladders.ab.length<2);set("t",U.fT(S.t),!man||S.ladders.t.length<2);
 set("iso",P.filme?"ISO "+S.filmIso+" (rolo)":String(S.iso),P.filme||S.ladders.iso.length<2);
 $$("#jg-filmw").hidden=!P.filme;if(P.filme){const fs=$$("#jg-filme");fs.innerHTML=P.isoFilm.map(v=>'<option>'+v+'</option>').join("");fs.value=String(S.filmIso);fs.disabled=P.instant||S.pend.length>0;$$("#jg-cor").checked=S.cor;$$("#jg-cor").disabled=S.pend.length>0}
 $$("#jg-nota").textContent=({manual:"Controle total da exposição.",av:"Prioridade de abertura: você escolhe a abertura, a câmera escolhe o tempo.",auto:"Câmera automática: ela escolhe abertura e tempo. Use o zoom, o foco e o tripé.",fixo:"Câmera simples: tempo e abertura fixos. Escolha o filme (ISO) para acertar a luz."})[P.modo]+(P.aprox?"":"")+" Limites: tempo "+U.fT(P.tRapido)+" a "+U.fT(P.tLento)+" (típicos da categoria).";
 const fp=$$("#jg-focop");fp.innerHTML=P.focoFixo?'<span class="sub">Foco fixo.</span>':'<button type="button" class="qc" data-fp="a">Foco no alvo</button><button type="button" class="qc" data-fp="b">Foco no fundo</button><button type="button" class="qc" data-fp="i">Foco ∞</button>';
 $$("#jg-foco-r").disabled=!!P.focoFixo||(P.af&&!P.mf);
 $$("#jg-tri").setAttribute("aria-pressed",!!S.tripe);$$("#jg-grd").setAttribute("aria-pressed",!!PR.grade);$$("#jg-grade").hidden=!PR.grade;
 $$("#jg-som").setAttribute("aria-pressed",!!PR.som);$$("#jg-pan").hidden=!(cenaObj().velocidadeAlvo>0);$$("#jg-pan").setAttribute("aria-pressed",!!S.pan);
 const cv=$$("#jg-cv"),w=480,h=Math.round(w*P.sn.h/P.sn.w);if(cv.height!==h){cv.height=h}$$("#jg-vf").style.aspectRatio=P.sn.w+"/"+P.sn.h;
 filmSt();dist();S.dirty=true}
const fz=p=>p>=1000?Infinity:0.3*Math.pow(100/0.3,p/1000);
const zf=d=>!isFinite(d)||d>=100?1000:clamp(1000*Math.log(d/0.3)/Math.log(100/0.3),0,1000);
function dist(){$$("#jg-foco-r").value=Math.round(zf(S.foco))}
function filmSt(){const e=$$("#jg-rolo-st"),P=S.P;if(!P.filme){e.hidden=true;return}e.hidden=false;
 e.innerHTML='Rolo na câmera: <b>'+S.pend.length+' / '+P.poses+'</b> poses. '+(S.pend.length?'<button type="button" class="btn" id="jg-rev-b">Revelar rolo</button>':'A foto só aparece depois de revelar.')}

/* ---------- laço do visor ---------- */
let raf=0,ult=0;
function ativo(){const e=root();return e&&!e.classList.contains("hide")&&!document.hidden&&S.P&&S.view==="estudio"&&$$("#jg-estudio")&&!$$("#jg-estudio").hidden}
function loop(){raf=requestAnimationFrame(ts=>{loop();if(!ativo())return;const fps=cenaObj().velocidadeAlvo>0?18:10;
 if(!(S.dirty||(S.anim&&ts-ult>1000/fps)))return;if(ts-ult<45)return;ult=ts;
 if(S.anim&&!S.dirtyOnly)S.tempo=(performance.now()/1000)%Math.max(1,cenaObj().duracao||10);
 desenha()})}
function desenha(){S.dirty=false;autoExp();$$("#jg-o-ab").textContent=U.fN(S.f);$$("#jg-o-t").textContent=U.fT(S.t);
 const cv=$$("#jg-cv");let m;try{m=CENAS.render(cv,params("visor"))}catch(e){return}
 S.m=m;hud(m)}
function hud(m){
 const meter=$$("#jg-meter"),e=clamp(m.expo,-3.3,3.3);$$("#jg-agulha").style.left=((e+3.3)/6.6*100)+"%";
 const cor=Math.abs(m.expo)<=.4?"ok":Math.abs(m.expo)<=1.2?"mid":"ruim";meter.dataset.q=cor;
 const txt=Math.abs(m.expo)<=.4?"exposição certa":m.expo>0?"superexposta":"subexposta";
 meter.setAttribute("aria-valuenow",U.n1(e));meter.setAttribute("aria-valuetext",U.fEv(m.expo)+" passos, "+txt);
 $$("#jg-hud").innerHTML='<span>'+U.fT(S.t)+'</span><span>'+U.fN(S.f)+'</span><span>ISO '+(S.P.filme?S.filmIso:S.iso)+'</span><span>'+Math.round(S.focal)+' mm</span><span>'+U.fD(S.foco)+'</span>';
 const f=$$("#jg-foco");f.dataset.q=m.alvo.noQuadro?(m.alvo.nitido>=.9?"ok":m.alvo.nitido>=.6?"mid":"ruim"):"fora";
 $$("#jg-tre").hidden=!(m.borraTremorPx>=1.5);
 const to=d=>isFinite(d)?zf(d)/10:100;
 const dof=$$("#jg-dof"),a=to(m.dof.perto),b=isFinite(m.dof.longe)?to(m.dof.longe):100;dof.style.left=a+"%";dof.style.width=Math.max(.8,b-a)+"%";
 $$("#jg-mka").style.left=to(m.alvo.dist)+"%";$$("#jg-mkb").style.left=to(m.fundo.dist)+"%";
 $$("#jg-fov").textContent="Campo de visão "+Math.round(m.fovH)+"° · profundidade de campo "+U.fD(m.dof.perto)+" a "+U.fD(m.dof.longe)+" · hiperfocal "+U.fD(m.hiperfocal);
 const lv=$$("#jg-live");const k=Math.round(m.expo*2);if(S.lastK!==k){S.lastK=k;clearTimeout(S.lt);S.lt=setTimeout(()=>{lv.textContent="Fotômetro "+U.fEv(m.expo)+": "+txt},500)}}

/* ---------- ações ---------- */
function passo(id,s){const P=S.P,ar=S.ladders[id==="ab"?"ab":id==="t"?"t":"iso"];if(!ar)return;
 if(id==="ab"&&P.modo==="av"||P.modo==="manual"||id==="ab"&&P.modo==="av"){}
 const cur=id==="ab"?S.f:id==="t"?S.t:S.iso;let i=U.maisPerto(ar,cur);i=clamp(i+s,0,ar.length-1);
 if(id==="ab")S.f=ar[i];else if(id==="t")S.t=ar[i];else S.iso=ar[i];
 fecha();autoExp();ui()}
function zoomTo(p){const L=S.L;if(L.fmin===L.fmax)return;S.focal=L.pontos?L.pontos[p>=1?1:0]:L.fmin*Math.pow(L.fmax/L.fmin,clamp(p,0,1000)/1000);escadas();S.f=snap(S.ladders.ab,S.f);fecha();ui()}
function zoomStep(s){const L=S.L;if(L.fmin===L.fmax||L.pontos)return;S.focal=clamp(S.focal*Math.pow(2,s/6),L.fmin,L.fmax);escadas();S.f=snap(S.ladders.ab,S.f);fecha();ui()}
function foca(d){if(S.P.focoFixo)return;S.foco=d;fecha();dist();S.dirty=true}
function fecha(){if(S.view==="estudio"&&!$$("#jg-rev").hidden){$$("#jg-rev").hidden=true;$$("#jg-cam").hidden=false}S.dirty=true}
function toggleTri(){if(S.tripeBusy)return;if(S.tripe){S.tripe=0;ui();return}
 S.tripeBusy=1;const b=$$("#jg-tri");b.textContent="Montando…";$$("#jg-shut").disabled=true;
 setTimeout(()=>{S.tripe=1;S.tripeBusy=0;b.textContent="Tripé";$$("#jg-shut").disabled=false;ui()},RM.matches?600:2000)}
function enquadra(){const m=S.m;if(!m)return;const p=m.alvo.pos;S.mira.x=clamp(S.mira.x+(p.x-.5)*m.fovH/25,-1,1);S.mira.y=clamp(S.mira.y-(p.y-.5)*m.fovV/25,-1,1);S.dirty=true}
function setCena(id){S.cena=id;S.varId="";S.mira={x:0,y:0};S.pan=0;const c=cenaObj();S.foco=S.P.focoFixo||c.alvo.dist;expInicial();fecha();ui()}

/* som: clique sintetizado, só depois de um gesto */
let AC=null;
function clique(){if(!PR.som)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
 [[0,.03,1800],[.07,.02,3200]].forEach(a=>{const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*a[1],AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);n.buffer=b;const f=AC.createBiquadFilter();f.type="bandpass";f.frequency.value=a[2];const g=AC.createGain();g.gain.value=.25;n.connect(f);f.connect(g);g.connect(AC.destination);n.start(t+a[0])})}catch(e){}}

/* ---------- disparo ---------- */
function disparar(){
 if(S.busy||S.tripeBusy||!S.P)return;const P=S.P;
 if(P.filme&&S.pend.length>=P.poses){say("Rolo cheio: revele para continuar");return}
 S.busy=true;clique();const bk=$$("#jg-black");bk.classList.add("on");setTimeout(()=>bk.classList.remove("on"),RM.matches?0:180);
 const o=params("foto",S.tempo),snapx={cena:S.cena,varId:S.varId,cam:S.camId,lente:S.L.nome,tripe:S.tripe,mis:S.mis,crop:P.sn.crop||1};
 PR.n++;if(!PR.cams.includes(S.camId))PR.cams.push(S.camId);
 if(P.filme){S.pend.push({o,x:snapx});S.busy=false;filmSt();ui();$$("#jg-live").textContent="Pose "+S.pend.length+" de "+P.poses+" registrada no rolo.";say("Pose "+S.pend.length+"/"+P.poses+" no rolo");salvaPR();checaSelos();return}
 setTimeout(()=>{try{resultado(o,snapx)}catch(e){console.error(e)}S.busy=false},40)}
function fotoCanvas(o,w){const cv=document.createElement("canvas");cv.width=w;cv.height=Math.round(w*o.sensor.h/o.sensor.w);const m=CENAS.render(cv,Object.assign({},o,{qualidade:"foto"}));return{cv,m}}
function miss(id){return MIS.find(x=>x.id===id)}
function thumb(cv){const t=document.createElement("canvas");t.width=240;t.height=Math.round(240*cv.height/cv.width);t.getContext("2d").drawImage(cv,0,0,t.width,t.height);return t.toDataURL("image/jpeg",.7)}
function cartao(o,x,cv,m,extraHtml){
 const mi=x.mis?miss(x.mis):null,av=mi?avalia(mi,m,o,x):null,why=porque(m,o,x);
 if(av){const ant=PR.m[mi.id]||0;if(av.est>ant){PR.m[mi.id]=av.est}}
 const stars=av?'<div class="jg-stars" aria-label="'+av.est+' de 3 estrelas">'+[1,2,3].map(i=>'<span class="'+(i<=av.est?"on":"")+'">★</span>').join("")+'</div>':"";
 const chk=av?'<ul class="jg-chk">'+av.it.map(i=>'<li class="'+(i.ok?"ok":"no")+'"><b>'+(i.ok?"✓":"✗")+'</b> <small>'+i.e+'★</small> '+ES(i.r)+': '+ES(i.v)+'</li>').join("")+'</ul>':"";
 const met='<ul class="jg-met"><li>Exposição <b>'+U.fEv(m.expo)+'</b></li><li>Alvo <b>'+Math.round(m.alvo.nitido*100)+'%</b> nítido</li><li>Fundo <b>'+U.n1(m.fundo.desfoquePx)+' px</b> de desfoque</li><li>Movimento <b>'+U.n1(m.borraMovPx)+' px</b></li><li>Ruído <b>'+Math.round(m.ruido*100)+'%</b></li></ul>';
 const rev=$$("#jg-rev");
 rev.innerHTML='<div class="jg-ph"></div>'+stars+(mi?'<p class="sub"><b>'+ES(mi.t)+'</b></p>':'')+met+chk+'<ul class="jg-why">'+why.map(w=>'<li>'+ES(w)+'</li>').join("")+'</ul>'+
 '<div class="tch"><button type="button" class="btn p" data-a="outra">Tirar outra</button><button type="button" class="btn" data-a="ver">Ver em tela cheia</button><button type="button" class="btn" data-a="salvar">Salvar no rolo</button><button type="button" class="btn" data-a="baixar">Baixar PNG</button>'+(S.prev?'<button type="button" class="btn" data-a="comp">Comparar com a anterior</button>':'')+'</div><div id="jg-cmp"></div>';
 rev.querySelector(".jg-ph").append(cv);cv.classList.add("jg-zoomable");cv.title="Toque para ver em tela cheia";cv.onclick=()=>verAtual();cv.setAttribute("role","img");cv.setAttribute("aria-label","Foto tirada: exposição "+U.fEv(m.expo));
 rev.hidden=false;$$("#jg-cam").hidden=true;
 S.last={o,x,m,cv,av};$$("#jg-live").textContent=av?"Resultado: "+av.est+" de 3 estrelas.":"Foto revelada. Exposição "+U.fEv(m.expo)+".";
 salvaPR();checaSelos();renderMis();
 if(!RM.matches)rev.scrollIntoView({block:"nearest",behavior:"smooth"});else rev.scrollIntoView({block:"nearest"})}
function resultado(o,x){const{cv,m}=fotoCanvas(o,960);cartao(o,x,cv,m)}
function registro(L){const l=S.last;if(!l)return;return{id:"f"+Date.now().toString(36)+Math.floor(Math.random()*1e3),ts:Date.now(),cam:l.x.cam,lente:l.x.lente,cena:l.x.cena,o:{focal:l.o.focal,f:l.o.f,t:l.o.t,iso:l.o.iso,foco:isFinite(l.o.foco)?l.o.foco:null,mira:l.o.mira,tremor:l.o.tremor,pan:l.o.pan,tempo:l.o.tempo,variante:l.o.variante||null,filme:l.o.filme||null,vinheta:l.o.vinheta,nitidez:l.o.nitidez,lamelas:l.o.lamelas},mis:l.x.mis||null,s:l.av?l.av.est:null,tripe:l.x.tripe?1:0,th:thumb(l.cv)}}
function salvar(){const r=registro();if(!r)return;if(ALB.length>=30){say("Rolo cheio (30 fotos). Apague alguma na aba Rolo.");return}ALB.unshift(r);salvaAlb();say("Foto salva no rolo");renderGal()}
function legenda(c,r){const P=JG.cam.perfil(B[r.cam]);return[(B[r.cam]?qn(B[r.cam]):"Câmera")+" · "+r.lente,U.fN(r.o.f)+" · "+U.fT(r.o.t)+" s · ISO "+r.o.iso+" · "+U.fMm(r.o.focal),(CENAS.cena(r.cena)||{}).nome+" · "+U.dataBR(r.ts)]}
function baixa(cv,linhas,nome){
 const w=cv.width,h=cv.height,fs=Math.max(14,Math.round(w/44)),pad=fs,out=document.createElement("canvas");out.width=w;out.height=h+pad*4+fs*linhas.length*1.4;
 const g=out.getContext("2d");g.fillStyle="#f4f1ea";g.fillRect(0,0,out.width,out.height);g.drawImage(cv,0,0);
 g.fillStyle="#7d5f25";g.fillRect(0,h,w,3);g.fillStyle="#16130f";g.font="600 "+fs*1.15+"px Fraunces,Georgia,serif";g.fillText("A Evolução das Câmeras · Fotografar",pad,h+pad*2);
 g.font="400 "+fs+"px 'DM Sans',system-ui,sans-serif";linhas.forEach((l,i)=>g.fillText(l,pad,h+pad*3.2+i*fs*1.4));
 out.toBlob(async b=>{if(!b)return;try{const r=await saveFile(nome,b);say(r==="declined"?"Download cancelado":"Foto baixada")}catch(e){say("Não consegui baixar a foto")}},"image/png")}
function baixarAtual(){const l=S.last;if(!l)return;const{cv}=fotoCanvas(l.o,1200);baixa(cv,legenda(null,{cam:l.x.cam,lente:l.x.lente,o:l.o,cena:l.x.cena,ts:Date.now()}),"fotografar-"+Date.now()+".png")}

/* ---------- ver a foto em tela cheia (sem baixar) ---------- */
function ampliar(cv,linhas){let d=$$("#jg-tela");
 if(!d){d=document.createElement("dialog");d.id="jg-tela";d.className="jg-tela";d.setAttribute("aria-label","Foto em tela cheia");
  d.innerHTML='<div class="jg-zb"><button type="button" class="btn" data-z="baixar">Baixar PNG</button><button type="button" class="btn p" data-z="x">Fechar</button></div><img alt=""><p class="jg-zc"></p>';
  d.addEventListener("click",e=>{const b=e.target.closest("[data-z]");if(b){if(b.dataset.z==="x")d.close();else if(d._baixar)d._baixar();return}if(e.target===d)d.close()});
  d.addEventListener("close",()=>{const r=d._volta;d._volta=null;if(r&&r.focus)try{r.focus()}catch(e){}});
  document.body.append(d)}
 const img=d.querySelector("img");img.src=cv.toDataURL("image/jpeg",.92);img.alt="Foto tirada"+(linhas&&linhas.length?": "+linhas.join(" · "):"");
 d.querySelector(".jg-zc").textContent=(linhas||[]).join(" · ");d._baixar=()=>baixa(cv,linhas||[],"fotografar-"+Date.now()+".png");
 d._volta=document.activeElement;
 if(typeof d.showModal==="function"){try{d.showModal()}catch(e){d.setAttribute("open","")}}else d.setAttribute("open","");
 d.querySelector('[data-z="x"]').focus()}
function legAtual(l){return legenda(null,{cam:l.x.cam,lente:l.x.lente,o:l.o,cena:l.x.cena,ts:Date.now()})}
function verAtual(l){l=l||S.last;if(!l)return;const{cv}=fotoCanvas(l.o,1600);ampliar(cv,legAtual(l))}

/* ---------- revelar rolo ---------- */
async function revelar(){
 const P=S.P,lst=S.pend.slice();if(!lst.length)return;const rev=$$("#jg-rev");rev.hidden=false;$$("#jg-cam").hidden=true;
 rev.innerHTML='<p class="sub" role="status">Revelando… <span id="jg-rp">0</span>/'+lst.length+'</p><div class="jg-tira" id="jg-tira"></div><div class="tch"><button type="button" class="btn p" data-a="outra">Voltar ao visor</button></div>';
 S.pend=[];filmSt();ui();
 for(let i=0;i<lst.length;i++){await new Promise(r=>setTimeout(r,30));const{o,x}=lst[i];const{cv,m}=fotoCanvas(o,640);
  const mi=x.mis?miss(x.mis):null,av=mi?avalia(mi,m,o,x):null;if(av&&av.est>(PR.m[mi.id]||0))PR.m[mi.id]=av.est;
  S.last={o,x,m,cv,av};const f=document.createElement("figure");f.className="jg-fr";f.append(cv);const cap=document.createElement("figcaption");cap.textContent="Pose "+(i+1)+" · exposição "+U.fEv(m.expo)+(av?" · "+av.est+"★":"");f.append(cap);
  const z={o,x,m,cv,av};cv.classList.add("jg-zoomable");cv.title="Toque para ver em tela cheia";cv.onclick=()=>verAtual(z);
  const bv=document.createElement("button");bv.type="button";bv.className="btn";bv.textContent="Ver";bv.onclick=()=>verAtual(z);f.append(bv);
  const bt=document.createElement("button");bt.type="button";bt.className="btn";bt.textContent="Salvar";bt.onclick=()=>{S.last={o,x,m,cv,av};salvar();bt.disabled=true};f.append(bt);$$("#jg-tira").append(f);$$("#jg-rp").textContent=i+1}
 salvaPR();checaSelos("rolo");renderMis();$$("#jg-live").textContent="Rolo revelado.";say("Rolo revelado")}

/* ---------- missões e rolo (galeria) ---------- */
function totalEst(){return Object.values(PR.m).reduce((a,b)=>a+b,0)}
function renderMis(){const el=$$("#jg-miss");if(!el)return;
 const por={};MIS.forEach(m=>(por[m.c]=por[m.c]||[]).push(m));
 el.innerHTML='<p class="sub"><b>'+totalEst()+' de '+MIS.length*3+' estrelas.</b> Cada estrela exige as metas anteriores. Toque numa missão para jogar.</p>'+
 CENAS.lista.filter(c=>por[c.id]).map(c=>'<h3 class="jg-h">'+ES(c.nome)+'</h3><div class="jg-mg">'+por[c.id].map(m=>'<button type="button" class="jg-mc" data-mis="'+m.id+'"><b>'+ES(m.t)+'</b><span class="jg-es" aria-label="'+(PR.m[m.id]||0)+' de 3 estrelas">'+[1,2,3].map(i=>'<i class="'+(i<=(PR.m[m.id]||0)?"on":"")+'">★</i>').join("")+'</span><small>'+ES(m.p)+'</small></button>').join("")+'</div>').join("")+
 '<h3 class="jg-h">Selos</h3><div class="jg-selos">'+SELOS.map(s=>'<div class="jg-selo'+(PR.b[s[0]]?" on":"")+'"><b>'+ES(s[1])+'</b><small>'+ES(s[2])+'</small></div>').join("")+'</div>'}
function iniciaMis(id){const m=miss(id);if(!m||!CENAS.cena(m.c))return;S.mis=id;S.cena=m.c;S.varId=m.v||"";S.mira={x:0,y:0};S.pan=0;S.foco=S.P.focoFixo||cenaObj().alvo.dist;
 modo("livre");const pa=$$("#jg-pauta");pa.hidden=false;pa.innerHTML='<b>'+ES(m.t)+'</b> <button type="button" class="btn" data-a="sair">Sair da missão</button><p>'+ES(m.p)+'</p><ol class="jg-metas">'+m.s.map((cs,i)=>'<li>'+(i+1)+'★ '+cs.map(c=>ES(c.r)).join(" + ")+'</li>').join("")+'</ol><p class="sub">Dica: '+ES(m.d)+(m.e?" Equipamento: "+ES(m.e):"")+'</p>';ui()}
function renderGal(){const el=$$("#jg-galeria");if(!el)return;
 el.innerHTML=ALB.length?'<p class="sub">'+U.plural(ALB.length,"foto","fotos")+' no rolo (máx. 30). Marque duas para comparar.</p><div class="jg-gal">'+ALB.map((r,i)=>'<figure class="jg-it"><img src="'+r.th+'" alt="Foto '+(i+1)+': '+ES(r.lente)+'"><figcaption><small>'+ES(legenda(null,r)[0])+'<br>'+ES(legenda(null,r)[1])+(r.s!=null?' · '+r.s+'★':'')+'</small></figcaption><label class="ck"><input type="checkbox" data-sel="'+r.id+'"'+(S.sel.includes(r.id)?" checked":"")+'> Comparar</label><div class="tch"><button type="button" class="btn" data-gv="'+r.id+'">Ver</button><button type="button" class="btn" data-gb="'+r.id+'">Baixar</button><button type="button" class="btn" data-gx="'+r.id+'">Apagar</button></div></figure>').join("")+'</div><div id="jg-cmp2"></div>':'<p class="sub">O rolo está vazio. Tire fotos e use "Salvar no rolo".</p>'}
function comparaGal(){const a=S.sel.map(id=>ALB.find(r=>r.id===id)).filter(Boolean),el=$$("#jg-cmp2");if(!el)return;if(a.length<2){el.innerHTML="";return}
 const d=(r)=>legenda(null,r).join("<br>")+"<br>Estrelas: "+(r.s==null?"—":r.s);
 el.innerHTML='<h3 class="jg-h">Lado a lado</h3><div class="jg-cp">'+a.map(r=>'<figure><img src="'+r.th+'" alt="Foto para comparar"><figcaption><small>'+ES(legenda(null,r)[0])+'<br>'+ES(legenda(null,r)[1])+'<br>Foco '+(r.o.foco?U.fD(r.o.foco):"∞")+'</small></figcaption></figure>').join("")+'</div>'}
function regO(r){const P=JG.cam.perfil(B[r.cam]);return Object.assign({cena:r.cena,sensor:P.sn,semente:semente(),filme:r.o.filme||undefined},r.o,{foco:r.o.foco==null?Infinity:r.o.foco,variante:r.o.variante||undefined,sensor:P.sn})}
async function baixarReg(id){const r=ALB.find(x=>x.id===id);if(!r||!B[r.cam])return;const{cv}=fotoCanvas(regO(r),1200);baixa(cv,legenda(null,r),"fotografar-"+r.id+".png")}
function verReg(id){const r=ALB.find(x=>x.id===id);if(!r||!B[r.cam])return;const{cv}=fotoCanvas(regO(r),1600);ampliar(cv,legenda(null,r))}
function modo(m){S.modo=m;qa("#jogo [data-modo]").forEach(b=>{const on=b.dataset.modo===m||(m==="livre"&&b.dataset.modo==="livre");b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1});
 const est=m==="livre"||m==="estudio";$$("#jg-estudio").hidden=!est;$$("#jg-miss").hidden=m!=="missoes";$$("#jg-galeria").hidden=m!=="rolo";
 if(m==="missoes")renderMis();if(m==="rolo")renderGal();if(est){if(!S.mis){const p=$$("#jg-pauta");p.hidden=true}S.dirty=true}}

/* ---------- eventos ---------- */
function ligar(){
 const el=root();
 el.addEventListener("click",e=>{const t=e.target;let b;
  if(b=t.closest("[data-modo]")){if(b.dataset.modo!=="livre")S.view="estudio";modo(b.dataset.modo);return}
  if(b=t.closest("[data-d]")){passo(b.dataset.d,+b.dataset.s);return}
  if(b=t.closest("[data-cam]")){setCam(b.dataset.cam);S.mis=null;ui();return}
  if(b=t.closest("[data-eq]")){const r=JG.cam.lentePara(S.lentes,S.P,+b.dataset.eq,S.L);if(r){mudaLente(r.L,r.focal);fecha();ui()}else say("Esta câmera não tem lente para esse enquadramento");return}
  if(b=t.closest("[data-pt]")){S.focal=S.L.pontos[+b.dataset.pt];escadas();fecha();ui();return}
  if(b=t.closest("[data-fp]")){const m=S.m;if(!m)return;foca(b.dataset.fp==="a"?m.alvo.dist:b.dataset.fp==="b"?m.fundo.dist:Infinity);return}
  if(b=t.closest("[data-mis]")){iniciaMis(b.dataset.mis);return}
  if(b=t.closest("[data-gb]")){baixarReg(b.dataset.gb);return}
  if(b=t.closest("[data-gv]")){verReg(b.dataset.gv);return}
  if(b=t.closest("[data-gx]")){const i=ALB.findIndex(r=>r.id===b.dataset.gx);if(i>=0){ALB.splice(i,1);S.sel=S.sel.filter(x=>x!==b.dataset.gx);salvaAlb();renderGal()}return}
  if(b=t.closest("[data-a]")){const a=b.dataset.a;if(a==="outra"){$$("#jg-rev").hidden=true;$$("#jg-cam").hidden=false;S.prev=S.last;S.dirty=true;$$("#jg-shut").focus()}
   else if(a==="salvar")salvar();else if(a==="baixar")baixarAtual();else if(a==="ver")verAtual();
   else if(a==="comp"){const c=$$("#jg-cmp"),p=S.prev,l=S.last;if(!p||!c)return;c.innerHTML='<div class="jg-cp"></div>';const cp=c.firstChild;[p,l].forEach((z,i)=>{const f=document.createElement("figure"),cc=document.createElement("canvas");cc.width=480;cc.height=Math.round(480*z.cv.height/z.cv.width);cc.getContext("2d").drawImage(z.cv,0,0,cc.width,cc.height);f.append(cc);const cap=document.createElement("figcaption");cap.innerHTML="<small>"+(i?"Esta":"Anterior")+": "+ES(U.fN(z.o.f)+" · "+U.fT(z.o.t)+" s · ISO "+z.o.iso+" · "+U.fMm(z.o.focal))+"</small>";f.append(cap);cp.append(f)})}
   else if(a==="sair"){S.mis=null;$$("#jg-pauta").hidden=true;ui()}return}
  if(t.id==="jg-shut"){disparar();return}if(t.id==="jg-tri"){toggleTri();return}
  if(t.id==="jg-grd"){PR.grade=PR.grade?0:1;salvaPR();ui();return}if(t.id==="jg-som"){PR.som=PR.som?0:1;salvaPR();ui();return}
  if(t.id==="jg-pan"){S.pan=S.pan?0:(S.tripe?0:1);if(S.pan&&S.tripe)say("Para acompanhar, solte o tripé");ui();return}
  if(t.id==="jg-cen"){enquadra();return}if(t.id==="jg-rev-b"){revelar();return}});
 el.addEventListener("change",e=>{const t=e.target;
  if(t.dataset&&t.dataset.sel){S.sel=t.checked?S.sel.concat(t.dataset.sel).slice(-2):S.sel.filter(x=>x!==t.dataset.sel);renderGal();comparaGal();return}
  if(t.id==="jg-lente"){const L=S.lentes[+t.value];if(L)mudaLente(L);fecha();ui()}
  else if(t.id==="jg-cena")setCena(t.value);else if(t.id==="jg-var"){S.varId=t.value;S.dirty=true}
  else if(t.id==="jg-filme"){S.filmIso=+t.value;ui()}else if(t.id==="jg-cor"){S.cor=t.checked;S.dirty=true}
  else if(t.id==="jg-cam-i"){const v=t.value.trim(),c=C.find(x=>qn(x)+" ("+x.y+")"===v)||C.find(x=>norm(qn(x))===norm(v));if(c){setCam(c.id);S.mis=null;ui()}else{say("Escolha um nome da lista");ui()}}});
 el.addEventListener("input",e=>{const t=e.target;if(t.id==="jg-zoom")zoomTo(+t.value);else if(t.id==="jg-foco-r")foca(fz(+t.value))});
 el.addEventListener("wheel",e=>{const d=e.target.closest("[data-dial]");if(d&&!d.querySelector("button:disabled")){e.preventDefault();passo(d.dataset.dial,e.deltaY<0?1:-1)}else if(e.target.closest("#jg-zoom")){e.preventDefault();zoomStep(e.deltaY<0?1:-1)}},{passive:false});
 /* arrastar o visor = mira; toque simples = foco (câmeras AF) */
 const vf=$$("#jg-vf");let dr=null;
 vf.addEventListener("pointerdown",e=>{dr={x:e.clientX,y:e.clientY,mx:0,m:false};try{vf.setPointerCapture(e.pointerId)}catch(_){}});
 vf.addEventListener("pointermove",e=>{if(!dr||!S.m)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(!dr.m&&Math.hypot(dx,dy)<6)return;dr.m=true;
  const r=vf.getBoundingClientRect();S.mira.x=clamp(S.mira.x-dx/r.width*S.m.fovH/25,-1,1);S.mira.y=clamp(S.mira.y+dy/r.height*S.m.fovV/25,-1,1);dr.x=e.clientX;dr.y=e.clientY;S.dirty=true});
 vf.addEventListener("pointerup",e=>{if(dr&&!dr.m&&S.P&&S.P.af&&S.m){const r=vf.getBoundingClientRect(),p=S.m.alvo.pos,px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,near=Math.hypot(px-p.x,(py-p.y)*r.height/r.width)<Math.max(.12,S.m.alvo.cheio*.5);foca(near?S.m.alvo.dist:S.m.fundo.dist);say(near?"Foco no alvo":"Foco no fundo")}dr=null});
 el.addEventListener("keydown",e=>{const t=e.target;if(/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)&&t.type!=="range"&&t.type!=="checkbox")return;if(e.ctrlKey||e.metaKey||e.altKey||S.view!=="estudio"||$$("#jg-estudio").hidden)return;
  const k=e.key,s=e.shiftKey?-1:1,inVf=t.id==="jg-vf";let h=true;
  if(inVf&&k.startsWith("Arrow")){const st=.06;if(k==="ArrowLeft")S.mira.x=clamp(S.mira.x-st,-1,1);else if(k==="ArrowRight")S.mira.x=clamp(S.mira.x+st,-1,1);else if(k==="ArrowUp")S.mira.y=clamp(S.mira.y+st,-1,1);else S.mira.y=clamp(S.mira.y-st,-1,1);S.dirty=true}
  else if((k===" "||k==="Enter")&&(inVf)){disparar()}
  else if(/^[aA]$/.test(k)&&S.P.modo!=="auto"&&S.P.modo!=="fixo")passo("ab",s);else if(/^[tT]$/.test(k)&&S.P.modo==="manual")passo("t",s);else if(/^[iI]$/.test(k)&&!S.P.filme)passo("iso",s);
  else if(/^[fF]$/.test(k)&&!S.P.focoFixo)foca(clamp((isFinite(S.foco)?S.foco:100)*Math.pow(1.25,s),.3,1e9)>=100?Infinity:clamp((isFinite(S.foco)?S.foco:100)*Math.pow(1.25,s),.3,100));
  else if(k==="+"||k==="=")zoomStep(1);else if(k==="-"||k==="_")zoomStep(-1);else if(/^[gG]$/.test(k)){PR.grade=PR.grade?0:1;ui()}else if(/^[eE]$/.test(k))toggleTri();else if(/^[mM]$/.test(k)){PR.som=PR.som?0:1;ui()}else h=false;
  if(h)e.preventDefault()});
 const tl=el.querySelector(".jg-modos");tl.addEventListener("keydown",e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;const b=qa("[data-modo]",tl),i=b.indexOf(document.activeElement);if(i<0)return;const n=b[(i+(e.key==="ArrowRight"?1:b.length-1))%b.length];n.focus();n.click()});
 document.addEventListener("visibilitychange",()=>{S.dirty=true})}

/* ---------- integração com o site ---------- */
const _th=window.tabHook;window.tabHook=function(k){if(_th)_th.apply(this,arguments);if(k==="jogo"){mount();S.dirty=true}};
/* botão na ficha da câmera */
{const _i=window.info;window.info=function(){const r=_i.apply(this,arguments);try{const b=$$("#info [data-my]");if(b&&sel&&!$$("#info [data-jg]"))b.insertAdjacentHTML("afterend",' <button class="btn" type="button" data-jg="'+sel+'">Fotografar com esta</button>')}catch(e){}return r}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-jg]");if(!b||!B[b.dataset.jg])return;window.tab("jogo");mount();if(S.P||window.CENAS){setCam(b.dataset.jg);S.mis=null;ui()}});
JG.S=S;JG.mis=MIS;JG.avalia=avalia;JG.params=params;
})();
